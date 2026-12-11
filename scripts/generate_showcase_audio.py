"""Generate studio-quality neural MP3 voiceovers for Tariq Pass Interactive Showcase Mode.

Uses Microsoft Neural voices via edge-tts:
- Arabic (Egyptian Executive): ar-EG-ShakirNeural
- English (Executive Natural): en-US-ChristopherNeural (fallback: en-US-GuyNeural)

Usage:
    python scripts/generate_showcase_audio.py [--force]
"""

from __future__ import annotations

import asyncio
import json
import subprocess
import sys
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "public" / "audio" / "showcase"

VOICE_AR = "ar-EG-ShakirNeural"
VOICE_AR_FALLBACK = "ar-EG-SalmaNeural"
VOICE_EN_PRIMARY = "en-US-ChristopherNeural"
VOICE_EN_FALLBACK = "en-US-GuyNeural"


def sanitize_tts_text(text: str) -> str:
    """Replace typographic dashes that can stall Edge TTS SSML frames."""
    return text.replace("—", ", ").replace("–", " - ")

MPEG1_BITRATES = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320, 0]
MPEG2_BITRATES = [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160, 0]
SAMPLE_RATES = {
    3: [44100, 48000, 32000, 0],  # MPEG-1
    2: [22050, 24000, 16000, 0],  # MPEG-2
    0: [11025, 12000, 8000, 0],   # MPEG-2.5
}


def measure_mp3_duration_seconds(mp3_path: Path) -> float:
    """Compute exact MP3 duration in seconds by scanning MPEG Layer III frames."""
    data = mp3_path.read_bytes()
    n = len(data)
    pos = 0
    if n >= 10 and data[:3] == b"ID3":
        size = (
            ((data[6] & 0x7F) << 21)
            | ((data[7] & 0x7F) << 14)
            | ((data[8] & 0x7F) << 7)
            | (data[9] & 0x7F)
        )
        pos = 10 + size

    total_seconds = 0.0
    while pos + 4 <= n:
        b0, b1, b2 = data[pos], data[pos + 1], data[pos + 2]
        if b0 != 0xFF or (b1 & 0xE0) != 0xE0:
            pos += 1
            continue
        version_id = (b1 >> 3) & 0x03
        layer_id = (b1 >> 1) & 0x03
        bitrate_idx = (b2 >> 4) & 0x0F
        sample_idx = (b2 >> 2) & 0x03
        padding = (b2 >> 1) & 0x01

        if version_id == 1 or layer_id != 1 or bitrate_idx in (0, 15) or sample_idx == 3:
            pos += 1
            continue

        sample_rate = SAMPLE_RATES[version_id][sample_idx]
        if version_id == 3:
            bitrate = MPEG1_BITRATES[bitrate_idx] * 1000
            samples_per_frame = 1152
            frame_len = int((144 * bitrate) / sample_rate) + padding
        else:
            bitrate = MPEG2_BITRATES[bitrate_idx] * 1000
            samples_per_frame = 576
            frame_len = int((72 * bitrate) / sample_rate) + padding

        if frame_len <= 0 or pos + frame_len > n:
            break

        total_seconds += samples_per_frame / sample_rate
        pos += frame_len

    return total_seconds


def load_showcase_steps() -> list[dict]:
    """Load SHOWCASE_STEPS cleanly via tsx so TypeScript source stays the single source of truth."""
    cmd = (
        "npx --yes tsx -e "
        "\"import { SHOWCASE_STEPS } from './src/showcase/showcaseScript.ts'; "
        "process.stdout.write(JSON.stringify(SHOWCASE_STEPS));\""
    )
    res = subprocess.run(
        cmd,
        cwd=str(ROOT),
        shell=True,
        capture_output=True,
        text=True,
        encoding="utf-8",
        check=True,
    )
    return json.loads(res.stdout)


async def synthesize_one(
    semaphore: asyncio.Semaphore,
    lang: str,
    step_id: str,
    text: str,
    voice: str,
    rate: str,
    out_path: Path,
    force: bool,
    fallback_voice: str | None = None,
) -> tuple[str, str, Path, int, float]:
    """Synthesize one narration clip to MP3 with concurrency limiting and atomic write."""
    out_path.parent.mkdir(parents=True, exist_ok=True)
    if not force and out_path.exists() and out_path.stat().st_size > 1024:
        return lang, step_id, out_path, out_path.stat().st_size, measure_mp3_duration_seconds(out_path)

    tmp_path = out_path.with_suffix(".mp3.tmp")
    if tmp_path.exists():
        tmp_path.unlink(missing_ok=True)
    clean_text = sanitize_tts_text(text)

    async with semaphore:
        last_err: Exception | None = None
        for attempt in range(4):
            active_voice = voice if attempt < 2 or not fallback_voice else fallback_voice
            try:
                comm = edge_tts.Communicate(text=clean_text, voice=active_voice, rate=rate)
                await asyncio.wait_for(comm.save(str(tmp_path)), timeout=40)
                if tmp_path.exists() and tmp_path.stat().st_size > 1024:
                    tmp_path.replace(out_path)
                    dur = measure_mp3_duration_seconds(out_path)
                    await asyncio.sleep(0.6)
                    return lang, step_id, out_path, out_path.stat().st_size, dur
            except Exception as exc:
                last_err = exc
                if tmp_path.exists():
                    tmp_path.unlink(missing_ok=True)
                await asyncio.sleep(2.0 * (attempt + 1))
        raise RuntimeError(f"Failed synthesizing {out_path.name}: {last_err}")


async def main() -> None:
    force = "--force" in sys.argv
    steps = load_showcase_steps()
    valid_ids = {step["id"] for step in steps}

    # Remove stale MP3 clips from older iterations
    for lang_dir in ("ar", "en"):
        folder = OUT_DIR / lang_dir
        if folder.exists():
            for existing in folder.glob("*.mp3"):
                if existing.stem not in valid_ids:
                    existing.unlink()
                    print(f"PRUNED stale audio: {existing.relative_to(ROOT)}")

    semaphore = asyncio.Semaphore(1)
    tasks = []

    for step in steps:
        step_id = step["id"]
        ar_tts_text = step.get("spokenAr") or step["narrationAr"]
        tasks.append(
            synthesize_one(
                semaphore=semaphore,
                lang="ar",
                step_id=step_id,
                text=ar_tts_text,
                voice=VOICE_AR,
                rate="+2%",
                out_path=OUT_DIR / "ar" / f"{step_id}.mp3",
                force=force,
                fallback_voice=VOICE_AR_FALLBACK,
            )
        )
        tasks.append(
            synthesize_one(
                semaphore=semaphore,
                lang="en",
                step_id=step_id,
                text=step["narrationEn"],
                voice=VOICE_EN_PRIMARY,
                rate="+0%",
                out_path=OUT_DIR / "en" / f"{step_id}.mp3",
                force=force,
                fallback_voice=VOICE_EN_FALLBACK,
            )
        )

    results = await asyncio.gather(*tasks)
    totals = {"ar": 0.0, "en": 0.0}
    for lang, step_id, path, size, dur in results:
        totals[lang] += dur
        rel = path.relative_to(ROOT)
        print(f"OK {rel} ({size:,} bytes, {dur:.1f}s)")

    print(
        f"\nGenerated {len(results)} studio neural voiceover files."
        f"\nTotal AR spoken: {totals['ar']:.1f}s ({totals['ar']/60:.2f}m)"
        f"\nTotal EN spoken: {totals['en']:.1f}s ({totals['en']/60:.2f}m)"
    )


if __name__ == "__main__":
    try:
        asyncio.run(main())
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        sys.exit(1)
