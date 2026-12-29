---
title: Insomniverse
year: '2026'
summary: Walk through Insomniverse in your browser.
url: https://insomniverse.chriest.me
note: At your own risk
youtube: SjaOeL8lAd4
about:
  - >-
    Deep nights feel sealed off from daytime—a place that keeps stretching outward with no clear edge. Thoughts turn sharp, tangled, and hypersensitive, carrying a quiet toxicity. Underneath is a slower trance: floating and sinking at once.
  - >-
    Insomniverse began as a track from those hours. This is the world around it.
img: ../../src/assets/works/insomniverse/lead.jpg
alt: A narrow canyon glowing yellow at its far end, with amber blisters, red spore heads and steam rising from a crack in the floor
cardImg: ../../src/assets/works/insomniverse/card.jpg
cardAlt: Bright yellow caustic sky above a field of pale stalks and dark spore heads, titled {INSOMNIVERSE}.loop()
credits:
  - { role: Music, name: Chriest Yu }
  - { role: Visuals, name: 'Directed by Chriest Yu, coded with Claude, Codex and Gemini' }
  - { role: Audio playback, name: Audiorective, url: https://github.com/rytho-ai/audiorective }
---

#### From music to code

The track sat finished in my work folder for more than a year. It felt incomplete without a visual companion, so I tried a few generative video tools at the time—none of them landed. I didn't have the patience or the mood to wrestle with video prompts and complex pipelines, so I left it there.

Recently, inspired by people coding their videos directly, I started a new attempt. Compared to generative video, working in code felt like total freedom. Language models are remarkably capable at coding now, and coding is my second nature: I know how to build what I have in mind, and when I don't, learning and working through ideas with AI is far easier when the conversation is about code and software. Making it a web app became the obvious choice—an interactive experience I hadn't originally planned, yet one that makes complete sense now.

#### First attempt

I started by feeding the song to Astra 6.3 without giving it any context. Its description of the overall mood and each section matched the images in my head startlingly closely. SUPER SCARY

From there we began crafting demos. The initial idea was something like the old Windows 3D Maze screensaver: interactive proofs of concept in Three.js where you choose which way to turn as the track plays. They were great fun from a retro-game angle, and the three early studies still run on their own—but to recreate the sense of oppression, mystery, and disturbing I wanted, the space needed something more authentic.

[![Pale stalks with dark heads under a low yellow ceiling](../../src/assets/works/insomniverse/sporarium.jpg)](https://insomniverse.chriest.me/sporarium)

*[Enter Sporarium](https://insomniverse.chriest.me/sporarium)*

[![A pixelated vault of violet gills with small glowing growths](../../src/assets/works/insomniverse/lamella.jpg)](https://insomniverse.chriest.me/lamella)

*[Enter Lamella](https://insomniverse.chriest.me/lamella)*

[![A dark maze of grey stalks with red spore heads](../../src/assets/works/insomniverse/anastomosis.jpg)](https://insomniverse.chriest.me/anastomosis)

*[Enter Anastomosis](https://insomniverse.chriest.me/anastomosis)*

#### Concept art and one shader

To move past separate 3D meshes, I split the exploration along two tracks. On one hand, I shifted toward a single-shader approach, collecting surface textures and lighting references on Shadertoy that matched the feeling I was after. On the other, I worked with Gemini on concept paintings to hold the visual inspiration and scale.

![A painterly yellow canyon of towering dark-headed stalks with a lone hooded figure holding a light below](../../src/assets/works/insomniverse/concept-1.jpg)
![A sheer tangled ochre cliff rising into mist above a lone hooded figure at the water's edge](../../src/assets/works/insomniverse/concept-2.jpg)

*Concept paintings created with Gemini as visual references*

Merging those two threads produced the first shader demo. Instead of placing separate 3D models beside each other, one mathematical surface defines the whole space, so walls, strands, and blisters grow out of the same material.

Working this way feels unexpectedly philosophical. It echoes the Sāṃkhya view of the world, where everything that appears—from physical form to mental and spiritual events—unfolds out of a single underlying nature, Prakṛti. Here, one continuous equation gives rise to every wall, strand, blister, and shift in atmosphere.

![An amber canyon of thin strands and dark spores](../../src/assets/works/insomniverse/threejs-canyon.jpg)
![The final canyon, with dense pale growth on both walls](../../src/assets/works/insomniverse/canyon.jpg)

*An early Three.js study, and the same world rebuilt as one shader*

#### Tuning it live

The best part of this code-based approach is total freedom. Whenever I needed to shape a detail, agents could build ad-hoc controls right over the live scene so I could tweak every parameter—camera angle, fog, perspective, zoom, particles, density—and see the result immediately. Refining it felt like writing automation in a mix: values ride along with the timeline automatically, and I can grab any slider by hand to override it until the atmosphere sits right.

![The canyon with a panel of sliders over it](../../src/assets/works/insomniverse/tuning-panel.jpg)

*The tuning build, with live parameter sliders over the scene*

#### Directing the film from the same world

The website lets you look around freely, while the film and short vertical clips needed deliberate framing. I had a small browser editor built for them: pick a span on the waveform, place camera points snapped to the beat, drag the frame to aim, and render it out frame by frame. Every video is the exact same world, seen through a directed camera.

![An editor with a vertical video preview, camera sliders and a waveform timeline](../../src/assets/works/insomniverse/reel-editor.jpg)

*The camera editor, plotting a vertical cut against the waveform*

#### On making it this way

Building all of this alone without agents would have taken forever—scrapping an engine mid-way, wiring ad-hoc tuning panels, and building a dedicated camera editor all for a single five-minute piece. Yet it feels far less like a shortcut than generating everything out of a video model. Every artistic decision, reference, and direction explored along the way was authored by me.

Are AIs taking creative jobs? Maybe—mostly the parts that matter less creatively yet occupy the majority of the effort. It is the best and worst era for technologists, artists, and everyone else.
