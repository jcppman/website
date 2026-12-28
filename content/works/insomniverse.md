---
title: Insomniverse
year: '2026'
summary: Walk through Insomniverse in your browser.
url: https://insomniverse.chriest.me
note: At your own risk
about:
  - >-
    Sleepless nights feel sealed off from daytime—a place that keeps stretching outward with no clear edge. Thoughts turn sharp, tangled, and hypersensitive, carrying a quiet toxicity. Underneath is a slower trance: floating and sinking at once.
  - >-
    Insomniverse began as a track from those hours. This is the world around it.
img: ../../src/assets/works/insomniverse/lead.jpg
alt: A narrow canyon glowing yellow at its far end, with amber blisters, red spore heads and steam rising from a crack in the floor
credits:
  - { role: Music, name: Chriest Yu }
  - { role: Visuals, name: 'Directed by Chriest Yu, coded with Claude, Codex and Gemini' }
  - { role: Audio playback, name: Audiorective, url: https://github.com/rytho-ai/audiorective }
---

#### From music to code

The music came first. After finishing the track, I wanted a visual piece to go with it and tried several rounds of AI video generation. Nothing held together—every take drifted away from what I was hearing, and I couldn't refine a detail without discarding the whole result. I set it aside.

A year later, AI coding agents had become capable enough to try a different route: instead of generating fixed clips, build the world in code. Working in code meant I could keep layering ideas and reshape any part of the piece directly against the music.

#### Three early mazes

It started as three interactive mazes built in Three.js where you choose which way to turn as the track plays. The yellow one felt the most unsettling, so I followed that direction. All three earlier studies still run on their own.

[![Pale stalks with dark heads under a low yellow ceiling](../../src/assets/works/insomniverse/sporarium.jpg)](https://insomniverse.chriest.me/sporarium)

*[Enter Sporarium](https://insomniverse.chriest.me/sporarium)*

[![A pixelated vault of violet gills with small glowing growths](../../src/assets/works/insomniverse/lamella.jpg)](https://insomniverse.chriest.me/lamella)

*[Enter Lamella](https://insomniverse.chriest.me/lamella)*

[![A dark maze of grey stalks with red spore heads](../../src/assets/works/insomniverse/anastomosis.jpg)](https://insomniverse.chriest.me/anastomosis)

*[Enter Anastomosis](https://insomniverse.chriest.me/anastomosis)*

#### Dropping 3D models for one shader

The next versions stayed in Three.js, piling on more and more separate meshes, until the seams started fighting the mood. I scrapped the 3D models and rebuilt the piece as a single shader. One mathematical surface defines the whole space, so walls, strands, and blisters grow out of the same material instead of sitting beside each other.

Working this way feels unexpectedly philosophical. It echoes the Sāṃkhya view of the world, where everything that appears—from physical form to mental and spiritual events—unfolds out of a single underlying nature, Prakṛti. Here, one continuous equation gives rise to every wall, strand, blister, and shift in atmosphere.

![An amber canyon of thin strands and dark spores](../../src/assets/works/insomniverse/threejs-canyon.jpg)
![The final canyon, with dense pale growth on both walls](../../src/assets/works/insomniverse/canyon.jpg)

*An early Three.js study, and the same world rebuilt as one shader*

#### Tuning it live

Because the world is drawn in real time, refining it felt closer to writing automation in a mix than rendering video. I placed a panel of sliders directly over the scene—speed, field of view, fog, particles, density. Just like riding faders against a DAW timeline, values move automatically with the track, and I can grab any slider by hand to override it until the atmosphere sits right.

![The canyon with a panel of sliders over it](../../src/assets/works/insomniverse/tuning-panel.jpg)

*The tuning build, with live parameter sliders over the scene*

#### Directing the film from the same world

The website lets you look around freely, while the film and short vertical clips needed deliberate framing. I built a small browser editor for them: pick a span on the waveform, place camera points snapped to the beat, drag the frame to aim, and render it out frame by frame. Every video is the exact same world, seen through a directed camera.

![An editor with a vertical video preview, camera sliders and a waveform timeline](../../src/assets/works/insomniverse/reel-editor.jpg)

*The camera editor, plotting a vertical cut against the waveform*

#### What made this possible

Scrapping a 3D engine mid-way, wiring a live-automation panel, and building a dedicated camera editor—all for a single five-minute piece—would not have been practical on my own a year earlier. This whole process, including building custom tools just to tweak the feel of a scene, is only feasible because of how good language models have become at writing code.
