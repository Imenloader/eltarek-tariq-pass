"""Generate studio-quality neural MP3 voiceovers for Tariq Pass Interactive Showcase Mode.

Uses Microsoft Neural voices via edge-tts:
- Arabic (Egyptian Executive): ar-EG-ShakirNeural
- English (Executive Natural): en-US-AndrewMultilingualNeural (fallback: en-US-ChristopherNeural)

Usage:
    python scripts/generate_showcase_audio.py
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
VOICE_EN_PRIMARY = "en-US-ChristopherNeural"
VOICE_EN_FALLBACK = "en-US-GuyNeural"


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
    text: str,
    voice: str,
    rate: str,
    out_path: Path,
    fallback_voice: str | None = None,
) -> tuple[Path, int]:
    """Synthesize one narration clip to MP3 with concurrency limiting, skip-existing, and retry."""
    out_path.parent.mkdir(parents=True, exist_ok=True)
    if out_path.exists() and out_path.stat().st_size > 1024:
        return out_path, out_path.stat().st_size

    tmp_path = out_path.with_suffix(".mp3.tmp")
    async with semaphore:
        last_err: Exception | None = None
        for attempt in range(3):
            active_voice = voice if attempt == 0 or not fallback_voice else fallback_voice
            try:
                comm = edge_tts.Communicate(text=text, voice=active_voice, rate=rate)
                await asyncio.wait_for(comm.save(str(tmp_path)), timeout=40)
                if tmp_path.exists() and tmp_path.stat().st_size > 1024:
                    tmp_path.replace(out_path)
                    return out_path, out_path.stat().st_size
            except Exception as exc:
                last_err = exc
                if tmp_path.exists():
                    tmp_path.unlink(missing_ok=True)
                await asyncio.sleep(1.5 * (attempt + 1))
        raise RuntimeError(f"Failed synthesizing {out_path.name}: {last_err}")


async def main() -> None:
    steps = load_showcase_steps()
    semaphore = asyncio.Semaphore(1)
    tasks = []

    for step in steps:
        step_id = step["id"]
        tasks.append(
            synthesize_one(
                semaphore=semaphore,
                text=step["narrationAr"],
                voice=VOICE_AR,
                rate="+2%",
                out_path=OUT_DIR / "ar" / f"{step_id}.mp3",
            )
        )
        tasks.append(
            synthesize_one(
                semaphore=semaphore,
                text=step["narrationEn"],
                voice=VOICE_EN_PRIMARY,
                rate="+0%",
                out_path=OUT_DIR / "en" / f"{step_id}.mp3",
                fallback_voice=VOICE_EN_FALLBACK,
            )
        )

    results = await asyncio.gather(*tasks)
    for path, size in results:
        rel = path.relative_to(ROOT)
        print(f"OK {rel} ({size:,} bytes)")
    print(f"Generated {len(results)} studio neural voiceover files.")


if __name__ == "__main__":
    try:
        asyncio.run(main())
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        sys.exit(1)
