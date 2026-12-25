# Podcast episodes

One episode per lesson: a conversation between two hosts (Nora, nurse educator; Theo, student) that covers the 80 to 90 percent of the study guide that matters most. The voices are computer generated.

1. **Script.** `content/podcasts/<module>__<topic>.json`, written from the lesson by the rules in `scripts/podcast/SPEC.md`. `check.py` checks the format; `checknums.py` lists numbers that are not in the lesson.
2. **Recording.** `render.py` uses [Ming 3.0 TTS](https://huggingface.co/inclusionAI/Ming-3.0-tts-tiny) (MIT licence) on Apple Silicon through mlx-audio, one line at a time with a fixed built-in voice for each host. Each line is transcribed with Whisper and compared with the script, and checked for the right voice, pace and a clean ending. Lines that fail are recorded again. `say.json` holds respellings for words the voice gets wrong.
3. **Check.** `listen.py` reports pace, voice drift, level jumps and gaps.
4. **Publish.** `publish.py` uploads the audio to the `podcasts` release and starts the deploy workflow, which copies the release files into the site (`audio/`). Audio is never committed to git. The site reads `audio/index.json` at run time, so finished episodes appear while the rest are being recorded.

In the player, playback stops at each question (`asks`) and shows tap-to-answer choices. With the screen locked it does not stop: the recording leaves a few seconds to think.

Limits: a GitHub Pages site can be 1 GB. At 40 kbps an episode is about 3.5 MB, so all 204 come to roughly 750 MB.
