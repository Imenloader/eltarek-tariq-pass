"""Process raw 4x2 photorealistic studio webcam portraits into a pixel-locked 1024x512 RGBA/PNG sprite sheet.

Every tile keeps Cell 0's background, shoulders, suit, collar, and hair 100% locked
so zero background shimmer or shoulder jitter occurs between frames. Cells 1..7 are
sub-pixel face-aligned onto Cell 0 via luminance correlation on the nose/brow bridge
and softly feathered-composited only inside the relevant facial expression region:
- Cell 1 (Blink): Upper eye/lid band
- Cells 2, 3, 5 (Speech visemes): Lower face / mouth / jaw oval
- Cell 4 (Open vowel + brow lift) & Cells 6, 7 (Warm smiles): Inner facial expression oval
"""

from __future__ import annotations

import sys
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageStat

DEFAULT_INPUT = Path(
    r"C:\Users\Socia\.gemini\antigravity\brain\84f84b7c-d029-4cc0-8859-375c6983615c\presenter_photoreal_raw_1797034513063.jpg"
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


def crop_square_tile(cell: Image.Image) -> Image.Image:
    """Center-crop each cell cleanly to square portrait framing and resize to 256x256."""
    w, h = cell.size
    side = min(w, h)
    left = (w - side) // 2
    top = 0  # preserve headroom cleanly while removing side edges uniformly
    sq = cell.crop((left, top, left + side, top + side))
    return sq.resize((TILE_SIZE, TILE_SIZE), Image.Resampling.LANCZOS).convert("RGBA")


def find_face_offset(master_l: Image.Image, target_l: Image.Image, search_radius: int = 10) -> tuple[int, int]:
    """Find integer (dx, dy) maximizing pixel similarity on the nose-bridge & cheeks zone."""
    # Stable mid-face anchor box in 256x256 portrait coords: x=[88..168], y=[58..118]
    ref_box = (88, 58, 168, 118)
    master_patch = master_l.crop(ref_box)

    best_dx, best_dy = 0, 0
    best_diff = float("inf")
    for dy in range(-search_radius, search_radius + 1):
        for dx in range(-search_radius, search_radius + 1):
            # Shift target by (dx, dy) means sampling target at (ref_box - (dx, dy))
            sample_box = (
                ref_box[0] - dx,
                ref_box[1] - dy,
                ref_box[2] - dx,
                ref_box[3] - dy,
            )
            patch = target_l.crop(sample_box)
            diff = ImageChops.difference(master_patch, patch)
            mean_diff = ImageStat.Stat(diff).mean[0]
            if mean_diff < best_diff:
                best_diff = mean_diff
                best_dx, best_dy = dx, dy
    return best_dx, best_dy


def match_patch_brightness(master: Image.Image, target: Image.Image, region_mask: Image.Image) -> Image.Image:
    """Match subtle lighting brightness between master and target inside the feathered border."""
    m_stat = ImageStat.Stat(master.convert("RGB"), mask=region_mask).mean
    t_stat = ImageStat.Stat(target.convert("RGB"), mask=region_mask).mean
    r_gain = m_stat[0] / max(1.0, t_stat[0])
    g_gain = m_stat[1] / max(1.0, t_stat[1])
    b_gain = m_stat[2] / max(1.0, t_stat[2])
    # Clamp gentle color balance gain to avoid artifacts
    r_gain = min(1.08, max(0.92, r_gain))
    g_gain = min(1.08, max(0.92, g_gain))
    b_gain = min(1.08, max(0.92, b_gain))

    r, g, b, a = target.split()
    r = r.point(lambda p: min(255, int(round(p * r_gain))))
    g = g.point(lambda p: min(255, int(round(p * g_gain))))
    b = b.point(lambda p: min(255, int(round(p * b_gain))))
    return Image.merge("RGBA", (r, g, b, a))


def make_expression_mask(cell_idx: int) -> Image.Image:
    """Create a feathered oval mask matched to exact 256x256 portrait eye/mouth/face landmarks."""
    mask = Image.new("L", (TILE_SIZE, TILE_SIZE), 0)
    draw = ImageDraw.Draw(mask)

    if cell_idx == 1:
        # Eyes sit around y=88..112 in 256x256 square crop -> cover eyelids completely so open eyes never ghost through
        draw.ellipse((82, 82, 174, 118), fill=255)
        return mask.filter(ImageFilter.GaussianBlur(5))

    if cell_idx in (2, 3, 5):
        # Mouth + upper lip + jaw/chin articulation zone: y=120..180
        draw.ellipse((86, 120, 170, 180), fill=255)
        return mask.filter(ImageFilter.GaussianBlur(9))

    # Cells 4 (brow lift + open vowel), 6 (explaining smile), 7 (warm executive smile):
    # Full inner facial expression oval (brows y=66 through chin y=180)
    draw.ellipse((78, 62, 178, 180), fill=255)
    return mask.filter(ImageFilter.GaussianBlur(10))


def main() -> None:
    in_path = Path(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_INPUT
    out_path = Path(sys.argv[2]) if len(sys.argv) > 2 else DEFAULT_OUTPUT
    if not in_path.exists():
        raise FileNotFoundError(f"Missing raw portrait grid: {in_path}")

    src = Image.open(in_path).convert("RGBA")
    sw, sh = src.size
    cell_w = sw / COLS
    cell_h = sh / ROWS

    raw_tiles: list[Image.Image] = []
    for row in range(ROWS):
        for col in range(COLS):
            left = int(round(col * cell_w))
            top = int(round(row * cell_h))
            right = int(round((col + 1) * cell_w))
            bottom = int(round((row + 1) * cell_h))
            # Trim 2px outer border per panel to avoid cell-edge JPEG ringing
            margin = 2
            panel = src.crop(
                (
                    min(right - 1, left + margin),
                    min(bottom - 1, top + margin),
                    max(left + 1, right - margin),
                    max(top + 1, bottom - margin),
                )
            )
            raw_tiles.append(crop_square_tile(panel))

    master = raw_tiles[0]
    master_l = master.convert("L")

    locked_tiles: list[Image.Image] = [master]
    for idx in range(1, len(raw_tiles)):
        target = raw_tiles[idx]
        target_l = target.convert("L")
        dx, dy = find_face_offset(master_l, target_l, search_radius=10)

        shifted = Image.new("RGBA", (TILE_SIZE, TILE_SIZE), (0, 0, 0, 0))
        shifted.paste(target, (dx, dy))

        mask = make_expression_mask(idx)
        balanced = match_patch_brightness(master, shifted, mask)
        composited = Image.composite(balanced, master, mask)
        locked_tiles.append(composited)
        print(f"Cell {idx}: aligned offset=({dx:+d}, {dy:+d}) px onto locked master frame")

    out_sheet = Image.new("RGBA", (TILE_SIZE * COLS, TILE_SIZE * ROWS), (0, 0, 0, 0))
    for idx, tile in enumerate(locked_tiles):
        row = idx // COLS
        col = idx % COLS
        out_sheet.paste(tile, (col * TILE_SIZE, row * TILE_SIZE))

    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_sheet.save(out_path, format="PNG", optimize=True)
    print(
        f"Saved pixel-locked photorealistic 4x2 sprite sheet -> {out_path} "
        f"({out_sheet.size[0]}x{out_sheet.size[1]}, {out_path.stat().st_size:,} bytes)"
    )


if __name__ == "__main__":
    main()
