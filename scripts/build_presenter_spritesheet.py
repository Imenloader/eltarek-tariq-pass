"""Process raw 4x2 chroma-green presenter sprite sheet into a pixel-aligned 1024x512 RGBA PNG.

Steps:
1. Splits the input image into a 4x2 grid (8 frames).
2. Removes background via flood-fill from cell edges using corner background color distance +
   green chroma detection, then applies green-spill suppression on boundary pixels.
3. Normalizes every character frame to consistent height and bottom-center baseline inside a
   256x256 transparent RGBA tile so switching poses during speech/pointing has zero jitter.
4. Saves to `public/images/showcase/presenter-spritesheet.png`.
"""

from __future__ import annotations

import sys
from collections import deque
from pathlib import Path

from PIL import Image

DEFAULT_INPUT = Path(
    r"C:\Users\Socia\.gemini\antigravity\brain\84f84b7c-d029-4cc0-8859-375c6983615c\scratch\presenter_raw.png"
)
DEFAULT_OUTPUT = (
    Path(__file__).resolve().parent.parent
    / "public"
    / "images"
    / "showcase"
    / "presenter-spritesheet.png"
)

TILE_SIZE = 256
COLS = 4
ROWS = 2


def is_bg_pixel(r: int, g: int, b: int, ref: tuple[int, int, int]) -> bool:
    """Detect pure/near chroma green or corner reference color safely."""
    # Strong green dominance (typical chroma key / anti-aliased bright green)
    green_dom = g - max(r, b)
    if g > 135 and green_dom > 36:
        return True
    dist = abs(r - ref[0]) + abs(g - ref[1]) + abs(b - ref[2])
    return dist < 72


def chroma_key_cell(cell: Image.Image) -> Image.Image:
    """Remove green background via edge-connected flood-fill + boundary despill."""
    rgba = cell.convert("RGBA")
    w, h = rgba.size
    px = rgba.load()

    # Sample top-left / top-right corners for reference background color
    samples = [px[2, 2], px[w - 3, 2], px[2, h // 2], px[w - 3, h // 2]]
    ref_r = sum(s[0] for s in samples) // len(samples)
    ref_g = sum(s[1] for s in samples) // len(samples)
    ref_b = sum(s[2] for s in samples) // len(samples)
    ref = (ref_r, ref_g, ref_b)

    visited = bytearray(w * h)
    q: deque[tuple[int, int]] = deque()

    def seed(x: int, y: int) -> None:
        idx = y * w + x
        if visited[idx]:
            return
        r, g, b, _ = px[x, y]
        if is_bg_pixel(r, g, b, ref):
            visited[idx] = 1
            q.append((x, y))

    for x in range(w):
        seed(x, 0)
        seed(x, h - 1)
    for y in range(h):
        seed(0, y)
        seed(w - 1, y)

    while q:
        cx, cy = q.popleft()
        px[cx, cy] = (0, 0, 0, 0)
        for nx, ny in ((cx - 1, cy), (cx + 1, cy), (cx, cy - 1), (cx, cy + 1)):
            if 0 <= nx < w and 0 <= ny < h:
                idx = ny * w + nx
                if not visited[idx]:
                    r, g, b, _ = px[nx, ny]
                    if is_bg_pixel(r, g, b, ref):
                        visited[idx] = 1
                        q.append((nx, ny))

    # Also clear closed chroma-green pockets (e.g. triangles between bent elbows and jacket)
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            if a > 0 and g > 130 and (g - max(r, b)) > 42:
                px[x, y] = (0, 0, 0, 0)

    # Feather & despill 2px boundary around transparent pixels (removes any green halo cleanly)
    to_soften: list[tuple[int, int, tuple[int, int, int, int]]] = []
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            if a == 0:
                continue
            adj_transparent = False
            for dy in (-1, 0, 1):
                for dx in (-1, 0, 1):
                    if dx == 0 and dy == 0:
                        continue
                    nx, ny = x + dx, y + dy
                    if 0 <= nx < w and 0 <= ny < h and px[nx, ny][3] == 0:
                        adj_transparent = True
                        break
                if adj_transparent:
                    break
            if adj_transparent:
                green_excess = g - max(r, b)
                if green_excess > 8:
                    new_g = max(r, b)
                    new_a = 110 if green_excess > 24 else 200
                    to_soften.append((x, y, (r, new_g, b, new_a)))

    for x, y, col in to_soften:
        px[x, y] = col

    return rgba


def fit_tiles_uniformly(keyed_cells: list[Image.Image]) -> list[Image.Image]:
    """Normalize with a shared scale and lock head center X + top Y so face never jitters across poses."""
    items: list[dict | None] = []
    max_cw = 1
    max_ch = 1
    for cell_rgba in keyed_cells:
        bbox = cell_rgba.getbbox()
        if not bbox:
            items.append(None)
            continue
        cropped = cell_rgba.crop(bbox)
        cw, ch = cropped.size
        # Find head horizontal center inside top 34% so extended pointing arms never shift the face
        head_band = cropped.crop((0, 0, cw, max(1, int(ch * 0.34))))
        head_bbox = head_band.getbbox()
        head_cx = ((head_bbox[0] + head_bbox[2]) / 2.0) if head_bbox else (cw / 2.0)
        items.append({"img": cropped, "cw": cw, "ch": ch, "head_cx": head_cx})
        max_cw = max(max_cw, cw)
        max_ch = max(max_ch, ch)

    max_w = TILE_SIZE - 16
    max_h = TILE_SIZE - 12
    shared_scale = min(max_w / max_cw, max_h / max_ch)

    tiles: list[Image.Image] = []
    for item in items:
        tile = Image.new("RGBA", (TILE_SIZE, TILE_SIZE), (0, 0, 0, 0))
        if item is not None:
            cw, ch = item["cw"], item["ch"]
            nw = max(1, int(round(cw * shared_scale)))
            nh = max(1, int(round(ch * shared_scale)))
            scaled_head_cx = item["head_cx"] * shared_scale
            resized = item["img"].resize((nw, nh), Image.Resampling.LANCZOS)

            ox = int(round((TILE_SIZE / 2.0) - scaled_head_cx))
            # Clamp horizontally only if image overflows tile boundary
            ox = max(0, min(TILE_SIZE - nw, ox))
            # Keep head locked cleanly near top edge without floating off bottom edge
            oy = max(4, TILE_SIZE - nh)
            tile.paste(resized, (ox, oy), resized)
        tiles.append(tile)
    return tiles


def main() -> None:
    in_path = Path(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_INPUT
    out_path = Path(sys.argv[2]) if len(sys.argv) > 2 else DEFAULT_OUTPUT
    if not in_path.exists():
        raise FileNotFoundError(f"Missing raw sprite sheet: {in_path}")

    src = Image.open(in_path).convert("RGBA")
    sw, sh = src.size
    cell_w = sw / COLS
    cell_h = sh / ROWS

    keyed_cells: list[Image.Image] = []
    for row in range(ROWS):
        for col in range(COLS):
            left = int(round(col * cell_w))
            top = int(round(row * cell_h))
            right = int(round((col + 1) * cell_w))
            bottom = int(round((row + 1) * cell_h))
            margin = 3
            cell = src.crop(
                (
                    min(right - 1, left + margin),
                    min(bottom - 1, top + margin),
                    max(left + 1, right - margin),
                    max(top + 1, bottom - margin),
                )
            )
            keyed_cells.append(chroma_key_cell(cell))

    tiles = fit_tiles_uniformly(keyed_cells)
    out_sheet = Image.new("RGBA", (TILE_SIZE * COLS, TILE_SIZE * ROWS), (0, 0, 0, 0))
    for idx, tile in enumerate(tiles):
        row = idx // COLS
        col = idx % COLS
        out_sheet.paste(tile, (col * TILE_SIZE, row * TILE_SIZE), tile)

    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_sheet.save(out_path, format="PNG", optimize=True)
    print(f"Saved pixel-aligned 4x2 RGBA sprite sheet -> {out_path} ({out_sheet.size[0]}x{out_sheet.size[1]}, {out_path.stat().st_size:,} bytes)")


if __name__ == "__main__":
    main()
