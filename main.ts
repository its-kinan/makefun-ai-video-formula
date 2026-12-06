import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "FORMULA: Milo Lock v1. TEMPLATE: [Milo sheet]+[action]+[setting]+[light]+[Pixar-style 3D, 9:16, 24fps]+[camera/motion]. SHEET: small orange tabby cat, big green eyes, blue knitted scarf. SEED 424242; reference image Milo_ref.png in every prompt. TOOLS: Midjourney --cref --sref for stills; Kling 2.1 video, 720x1280, 5s clips, motion 5, slow push-in; ElevenLabs voice clone Milo-warm; CapCut edit, -14 LUFS. WORKFLOW: 1 lock sheet+seed+ref; 2 still per scene; 3 animate; 4 voice+SFX; 5 piano bed; 6 QC vs ref. SOUND: rain loop -18dB, gentle piano 60bpm, Milo's warm meow, one voice only. QUALITY: 720x1280, 24fps, Pixar-style 3D, soft warm light, motion smoothing on, no flicker. S1: walks alone, gentle rain, lantern unlit, grey-blue. S2: lantern glows warm gold, rain turns to sparkles. S3: shares light with friends under one big umbrella, group close-up. CARRY: reuse seed+ref+sheet+voice+warm LUT every scene; reject any frame where eyes or scarf differ.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
