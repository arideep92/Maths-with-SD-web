# Maths with SD — Asset Licensing & Optimization Manifest

Every media asset in `/public/assets/` is sourced from verified open-license repositories (CC0 / Public Domain / CC BY / CC BY-SA) or generated procedurally specifically for **Maths with SD**. No copyrighted Rockstar Games, Apple, or unverified third-party media is used, and no fake stock portrait is misrepresented as SD's real identity.

## 1. Videos (`/public/assets/videos/` & `/public/assets/posters/`)

| Asset Path | Purpose | Source & Author | License | Notes |
| --- | --- | --- | --- | --- |
| `/assets/videos/hero/hero-desktop.mp4` & `.webm` | Scene 01 Hero Loop (1280x720) | Wikimedia Commons (`3D space tessellation of cubes and dodecahedra.ogg`) | CC BY-SA 4.0 | Transcoded, cropped, graded to pure neutral monochrome; 10s muted loop |
| `/assets/videos/hero/hero-mobile.mp4` | Scene 01 Mobile Square Hero (720x720) | Wikimedia Commons (`3D space tessellation of cubes and dodecahedra.ogg`) | CC BY-SA 4.0 | Compact neutral monochrome crop for 360px–430px viewports |
| `/assets/videos/transitions/golden-spiral.mp4` & `.webm` | Ambient Golden Ratio Transition (720p) | Wikimedia Commons (`Endless zoom into golden squares and their spiral, animation.webm`) | CC BY-SA 4.0 | Transcoded in pure neutral monochrome |
| `/assets/videos/transitions/lissajous.mp4` | 3D Mathematical Storytelling Ambient Loop (512x512) | Wikimedia Commons (`Simple Lissajous Animation.ogv`) | CC0 1.0 | Public domain neutral grayscale curve animation |
| `/assets/posters/*.webp` | Video poster fallbacks & Reduced-Motion stills | Extracted via `ffmpeg` from the videos above | Matches video license | Zero-JS static poster fallback |

## 2. Images (`/public/assets/images/`)

| Asset Path | Purpose | Source & Author | License |
| --- | --- | --- | --- |
| `/assets/images/teacher/soumen-das.webp` | Meet SD Educator Portrait (620x643 WebP) | Provided by user (Soumen Das) | Owner Supplied |
| `/assets/images/teacher/sd-studio-frame.webp` & `.svg` | Fallback studio emblem | Procedurally generated studio emblem for Maths with SD | Original Project Asset |
| `/assets/images/classroom/math-study.webp` & `-mobile.webp` | Focused mathematical study photography | Wikimedia Commons (`Math student IMIT PetrSU 2021.jpg`) | Public Domain |
| `/assets/images/classroom/lecture-hall.webp` | Interactive mathematics lecture room | Wikimedia Commons (`Professor and students in a university classroom in Tennessee.jpg`) | CC BY 4.0 |
| `/assets/images/classroom/secondary-class.webp` | Secondary school classroom engagement | Wikimedia Commons (`Reading Wikipedia in the Classroom for Secondary School Students 81.jpg`) | CC BY-SA 4.0 |
| `/assets/images/classroom/chalkboard-pure-math.webp` | Pure mathematics chalkboard equations | Openverse / Flickr (`edbrambley` — Pure Mathematics) | CC BY-SA 2.0 |
| `/assets/images/backgrounds/deep-blue-abstract.webp` | Deep navy cosmic abstract texture | Wikimedia Commons (`Aquarius Proprius 4 Dark Blue (7251979852).jpg`) | CC BY 2.0 |
| `/assets/images/backgrounds/dark-light-orbs.webp` | Dark-to-light bokeh geometric field | Wikimedia Commons (`Abstract Dark Light Orb Pattern DABS-7.jpg`) | CC BY-SA 4.0 |
| `/assets/images/backgrounds/platonic-construction.webp` | Physical Platonic solid construction | Wikimedia Commons (`Platonic Solid Construction.jpg`) | CC BY-SA 4.0 |
| `/assets/images/backgrounds/disdyakis-dodecahedron.webp` | Catalan polyhedron geometric render | Wikimedia Commons (`Disdyakis dodecahedron octahedral 2.png`) | CC BY-SA 4.0 |

## 3. 3D Models (`/public/assets/models/`)

| Asset Path | Purpose | Source | License |
| --- | --- | --- | --- |
| `/assets/models/compass/seadogs_compass_1k.gltf` | Classic divider/compass 3D prop | Poly Haven (`seadogs_compass`) | CC0 1.0 |
| `/assets/models/icosahedron.glb` | Regular 20-faced Platonic solid | Procedural glTF 2.0 binary exporter | Original Project Asset |
| `/assets/models/octahedron.glb` | Regular 8-faced Platonic solid | Procedural glTF 2.0 binary exporter | Original Project Asset |
| `/assets/models/torus.glb` | Parametric torus surface mesh | Procedural glTF 2.0 binary exporter | Original Project Asset |

## 4. PBR Textures (`/public/assets/textures/`)

| Asset Path | Purpose | Source | License |
| --- | --- | --- | --- |
| `/assets/textures/blue_metal_plate_*.webp` | Electric-blue brushed metallic 3D material | Poly Haven (`blue_metal_plate`) | CC0 1.0 |
| `/assets/textures/slate_floor_*.webp` | Dark slate surface material | Poly Haven (`slate_floor_03`) | CC0 1.0 |
| `/assets/textures/marble_*.webp` | Light-scene mineral material | Poly Haven (`marble_01`) | CC0 1.0 |

## 5. Lottie Animations (`/public/assets/animations/`)

| Asset Path | Purpose | Source | License |
| --- | --- | --- | --- |
| `/assets/animations/scroll-cue.json` | Scene 01 Hero scroll indicator | Procedural Lottie v5 JSON | Original Project Asset |
| `/assets/animations/math-orbit.json` | Scene 02–03 orbital concept indicator | Procedural Lottie v5 JSON | Original Project Asset |
