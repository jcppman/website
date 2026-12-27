---
title: Insomniverse
year: '2026'
summary: A five-minute walk through insomniverse, drawn live in your browser.
url: https://insomniverse.chriest.me
note: Five minutes, with sound
img: ../../src/assets/works/insomniverse/lead.jpg
alt: A narrow canyon glowing yellow at its far end, with amber blisters, red spore heads and steam rising from a crack in the floor
credits:
  - { role: Music, name: Chriest Yu }
  - { role: Visuals, name: 'Directed by Chriest Yu, coded with Claude, Codex and Gemini' }
  - { role: Audio playback, name: Audiorective, url: https://github.com/rytho-ai/audiorective }
---

#### The music came first

I finished the track late at night, and the images in it come from those hours. I always wanted to make a music video for it. I tried several versions with video generation, but none of them were good, so I gave up.

#### A year later

By then, language models could write code well enough to try again. Working in code, I could keep layering ideas and change any of them later. The piece became an experiment in making an artwork this way from end to end.

#### Three mazes

It began as three fungal mazes built with Three.js: one yellow, one blue and one red. The walls, stalks and spore heads were separate 3D models. The yellow maze was the uncomfortable one, so I kept going with it. You can still walk through all three.

[![Pale stalks with dark heads under a low yellow ceiling](../../src/assets/works/insomniverse/sporarium.jpg)](https://insomniverse.chriest.me/sporarium)

*[Enter Sporarium](https://insomniverse.chriest.me/sporarium)*

[![A pixelated vault of violet gills with small glowing growths](../../src/assets/works/insomniverse/lamella.jpg)](https://insomniverse.chriest.me/lamella)

*[Enter Lamella](https://insomniverse.chriest.me/lamella)*

[![A dark maze of grey stalks with red spore heads](../../src/assets/works/insomniverse/anastomosis.jpg)](https://insomniverse.chriest.me/anastomosis)

*[Enter Anastomosis](https://insomniverse.chriest.me/anastomosis)*

#### From Three.js to one shader

The next canyons were still made in Three.js, from more and more models. Then I dropped it and started again with a single shader. It describes the whole world as one mathematical shape, so walls, strands and blisters can grow into each other.

There are no 3D models left. The shader works out every pixel of every frame, which is much heavier to draw, so the page measures your device and adjusts the resolution to keep moving.

![An amber canyon of thin strands and dark spores](../../src/assets/works/insomniverse/threejs-canyon.jpg)
![The final canyon, with dense pale growth on both walls](../../src/assets/works/insomniverse/canyon.jpg)

*The canyon in Three.js, and in the final shader*

#### Tuning on screen

I put the controls on top of the scene and adjusted it while it played: walking speed, viewing angle, fog, floating particles, how tangled the strands are. The song sets some of these as it plays, until I move the slider and take over.

![The canyon with a panel of sliders over it](../../src/assets/works/insomniverse/tuning-panel.jpg)

*The tuning version, with the scene list and sliders*

#### Cut to the song

The song changed too. I shortened the dive in both the music and the picture. Just before the four-minute mark, the spore heads swell and burst on the drop.

![Spore heads bursting into yellow mist over dark growth](../../src/assets/works/insomniverse/burst.jpg)

*The burst*

At the end you shrink to a fortieth of your size and enter a crack in the wall. Inside is the canyon where you started, so the walk can go on without a cut.

#### An editor for the videos

The film and the Reels needed their own camera, so I had an editor built for them. I choose a part of the song, place camera points on the waveform, and drag the picture to aim. The start and end snap to the beat.

Every video is the same world seen through a different camera. When a camera move is ready, a script renders it frame by frame.

![An editor with a vertical video preview, camera sliders and a waveform timeline](../../src/assets/works/insomniverse/reel-editor.jpg)

*The editor, with one of the Reels open*
