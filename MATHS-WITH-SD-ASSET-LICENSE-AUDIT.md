# Maths with SD — Asset and License Audit

**Audit date:** 2026-12-03  
**Scope:** The 42 files under `public/assets/` and two local WOFF2 fonts under `src/app/fonts/`. This is a repository/source-reference inventory, not a legal opinion.

## Summary

- `public/assets/`: 42 files, about **7.7 MB** total.
- Referenced by current source: **4 files** — the educator portrait and three poster images.
- The remaining 38 files are not referenced by the scanned `src/` source, but are still copied into the static export because they are under `public/`.
- The existing [ASSET_MANIFEST.md](./ASSET_MANIFEST.md) states that assets are open-licensed or original. It does not consistently provide direct source URLs, exact source creators, per-file license texts, attribution strings, or modification details. Several files are not listed at all.
- This means provenance and obligations are **not sufficiently evidenced in this repository**. It does not establish infringement; confirm ownership and licenses with the asset owner before making that judgment.
- Two local font binaries are used through `next/font/local`. Upstream Inter and Space Grotesk are distributed under SIL Open Font License 1.1, but local file provenance/version and included notices were not documented in the checked source tree.

## Detailed inventory

“Manifest claim” below records what the checked-in manifest says; it is not independent proof of provenance. “Unused” means no path reference was found in the current `src/` scan, not that the file has never been used or is safe to delete.

### Videos — 7 files

| File | Current source use | Manifest claim / audit status |
| --- | --- | --- |
| `public/assets/videos/backgrounds/math-orbit.mp4` | Unused | **Not individually listed** in the manifest. Source/license unknown; owner verification required. |
| `public/assets/videos/hero/hero-desktop.mp4` | Unused | Manifest claims Wikimedia Commons “3D space tessellation of cubes and dodecahedra.ogg”, CC BY-SA 4.0, transcoded/cropped. No direct source URL, creator, exact source revision, or attribution text recorded. |
| `public/assets/videos/hero/hero-desktop.webm` | Unused | Same source/license claim and evidence gap as the desktop MP4. |
| `public/assets/videos/hero/hero-mobile.mp4` | Unused | Manifest claims same Wikimedia Commons source and CC BY-SA 4.0; modified/cropped derivative details and attribution are incomplete. |
| `public/assets/videos/transitions/golden-spiral.mp4` | Unused | Manifest claims Wikimedia Commons “Endless zoom into golden squares and their spiral, animation.webm”, CC BY-SA 4.0, transcoded. Direct source/creator/credit absent. |
| `public/assets/videos/transitions/golden-spiral.webm` | Unused | Same source/license claim and evidence gap as the golden-spiral MP4. |
| `public/assets/videos/transitions/lissajous.mp4` | Unused | Manifest claims Wikimedia Commons “Simple Lissajous Animation.ogv”, CC0 1.0. Direct source/creator evidence absent. |

### Posters — 5 files

| File | Current source use | Manifest claim / audit status |
| --- | --- | --- |
| `public/assets/posters/golden-spiral-poster.webp` | Unused | Manifest broadly claims posters are extracted from listed videos and inherit the video license. No per-file provenance/attribution. |
| `public/assets/posters/hero-desktop-poster.webp` | **Used** by `HeroScene.tsx` | Manifest broadly claims extraction from the desktop video and matching license; source video is claimed CC BY-SA 4.0. Attribution/derivative notice is not present in the site or manifest. |
| `public/assets/posters/hero-mobile-poster.webp` | **Used** by `HeroScene.tsx` | Manifest broadly claims extraction from the mobile video and matching license; source is claimed CC BY-SA 4.0. Attribution/derivative notice is not present in the site or manifest. |
| `public/assets/posters/lissajous-poster.webp` | **Used** by `MathStoryScene.tsx` | Manifest broadly claims extraction from the lissajous video; that video is claimed CC0 1.0. Verify the exact extracted source and provenance. |
| `public/assets/posters/math-orbit-poster.webp` | Unused | Manifest's wildcard poster statement is not tied to a manifest entry for `math-orbit.mp4`; source/license unknown pending verification. |

### Images — 12 files

| File | Current source use | Manifest claim / audit status |
| --- | --- | --- |
| `public/assets/images/backgrounds/dark-light-orbs.webp` | Unused | Manifest claims Wikimedia Commons “Abstract Dark Light Orb Pattern DABS-7.jpg”, CC BY-SA 4.0. No direct URL, creator, or credit string. |
| `public/assets/images/backgrounds/deep-blue-abstract.webp` | Unused | Manifest claims Wikimedia Commons “Aquarius Proprius 4 Dark Blue (7251979852).jpg”, CC BY 2.0. No direct URL, creator, or credit string. |
| `public/assets/images/backgrounds/disdyakis-dodecahedron.webp` | Unused | Manifest claims Wikimedia Commons “Disdyakis dodecahedron octahedral 2.png”, CC BY-SA 4.0. No direct URL, creator, or credit string. |
| `public/assets/images/backgrounds/platonic-construction.webp` | Unused | Manifest claims Wikimedia Commons “Platonic Solid Construction.jpg”, CC BY-SA 4.0. No direct URL, creator, or credit string. |
| `public/assets/images/classroom/chalkboard-pure-math.webp` | Unused | Manifest claims Openverse/Flickr user `edbrambley`, “Pure Mathematics”, CC BY-SA 2.0. No source permalink, exact creator identity, or required credit text. |
| `public/assets/images/classroom/lecture-hall.webp` | Unused | Manifest claims Wikimedia Commons “Professor and students in a university classroom in Tennessee.jpg”, CC BY 4.0. No direct URL, creator, or credit string. |
| `public/assets/images/classroom/math-study-mobile.webp` | Unused | Manifest claims Wikimedia Commons “Math student IMIT PetrSU 2021.jpg”, Public Domain. No direct source URL or public-domain evidence. |
| `public/assets/images/classroom/math-study.webp` | Unused | Same source/public-domain claim and evidence gap as the mobile variant. |
| `public/assets/images/classroom/secondary-class.webp` | Unused | Manifest claims Wikimedia Commons “Reading Wikipedia in the Classroom for Secondary School Students 81.jpg”, CC BY-SA 4.0. No direct URL, creator, or credit string. |
| `public/assets/images/teacher/sd-studio-frame.svg` | Unused | Manifest claims an original procedural project asset. No source/generation record; owner confirmation recommended. |
| `public/assets/images/teacher/sd-studio-frame.webp` | Unused | Manifest claims an original procedural project asset. No source/generation record; owner confirmation recommended. |
| `public/assets/images/teacher/soumen-das.webp` | **Used** by `siteConfig` / Meet SD section | Manifest says “Provided by user (Soumen Das)” and “Owner Supplied.” Confirm the person depicted and permission for public commercial-site use; no release or license evidence was reviewed. |

### 3D models — 8 files

| File | Current source use | Manifest claim / audit status |
| --- | --- | --- |
| `public/assets/models/compass/seadogs_compass_1k.gltf` | Unused | Manifest claims Poly Haven `seadogs_compass`, CC0 1.0. Direct model source URL/revision not included. |
| `public/assets/models/compass/seadogs_compass.bin` | Unused | Referenced as model data by the adjacent glTF, but not separately listed in manifest. Verify it is part of the claimed CC0 source package. |
| `public/assets/models/compass/textures/seadogs_compass_arm_1k.jpg` | Unused | Not separately listed in manifest. Verify source package and license linkage. |
| `public/assets/models/compass/textures/seadogs_compass_diff_1k.jpg` | Unused | Not separately listed in manifest. Verify source package and license linkage. |
| `public/assets/models/compass/textures/seadogs_compass_nor_gl_1k.jpg` | Unused | Not separately listed in manifest. Verify source package and license linkage. |
| `public/assets/models/icosahedron.glb` | Unused | Manifest claims procedural glTF exporter / original project asset. Retain the source/generator record or confirm project ownership. |
| `public/assets/models/octahedron.glb` | Unused | Manifest claims procedural glTF exporter / original project asset. Retain the source/generator record or confirm project ownership. |
| `public/assets/models/torus.glb` | Unused | Manifest claims procedural glTF exporter / original project asset. Retain the source/generator record or confirm project ownership. |

### Textures — 8 files

| File | Current source use | Manifest claim / audit status |
| --- | --- | --- |
| `public/assets/textures/blue_metal_plate_diff.webp` | Unused | Manifest claims Poly Haven `blue_metal_plate`, CC0 1.0. No direct source URL/revision. |
| `public/assets/textures/blue_metal_plate_nor.webp` | Unused | Same source/license claim; no direct source URL/revision. |
| `public/assets/textures/blue_metal_plate_rough.webp` | Unused | Same source/license claim; no direct source URL/revision. |
| `public/assets/textures/marble_diff.webp` | Unused | Manifest claims Poly Haven `marble_01`, CC0 1.0. No direct source URL/revision. |
| `public/assets/textures/marble_rough.webp` | Unused | Same source/license claim; no direct source URL/revision. |
| `public/assets/textures/slate_floor_diff.webp` | Unused | Manifest claims Poly Haven `slate_floor_03`, CC0 1.0. No direct source URL/revision. |
| `public/assets/textures/slate_floor_nor.webp` | Unused | Same source/license claim; no direct source URL/revision. |
| `public/assets/textures/slate_floor_rough.webp` | Unused | Same source/license claim; no direct source URL/revision. |

### Lottie JSON — 2 files

| File | Current source use | Manifest claim / audit status |
| --- | --- | --- |
| `public/assets/animations/math-orbit.json` | Unused | Manifest claims procedural Lottie v5 / original project asset. No source/generation record. |
| `public/assets/animations/scroll-cue.json` | Unused | Manifest claims procedural Lottie v5 / original project asset. No source/generation record. |

### Local fonts — 2 files

| File | Current source use | License/provenance status |
| --- | --- | --- |
| `src/app/fonts/Inter-Variable.woff2` | **Used** through `next/font/local` | Upstream Inter is SIL Open Font License 1.1. Exact local binary source/version and a retained license/notice were not documented in the checked tree. Confirm provenance and preserve the applicable OFL notice. |
| `src/app/fonts/SpaceGrotesk-Variable.woff2` | **Used** through `next/font/local` | Upstream Space Grotesk is SIL Open Font License 1.1. Exact local binary source/version and a retained license/notice were not documented in the checked tree. Confirm provenance and preserve the applicable OFL notice. |

## Rights and attribution follow-up

1. For each third-party asset, record a direct source permalink, exact author/creator, license identifier and version, required attribution, source revision/download date, and any changes made. Keep the license text or stable license URL with the project.
2. For claimed CC BY/CC BY-SA material, ensure attribution is displayed in a suitable credits/attributions location and identify adaptations. Where the source is CC BY-SA and the file is a derivative, verify the ShareAlike obligations with the rights owner. This is conditional on the manifest's claims being correct.
3. Verify that every compass texture and binary dependency belongs to the claimed Poly Haven package/license, and add entries for `math-orbit.mp4` and `math-orbit-poster.webp`.
4. Obtain owner confirmation for the educator portrait, procedural assets, and the local font binaries.
5. Confirm the accuracy and permission to reproduce the full review quotations and reviewer names. This audit did not contact reviewers or independently validate the current Google listing.
6. After verification, remove assets that are genuinely unused and not needed for future work. Do not delete assets before resolving rights/provenance or deployment references.

Upstream font license references: [Inter on Google Fonts](https://fonts.google.com/specimen/Inter/about), [Space Grotesk on Google Fonts](https://fonts.google.com/specimen/Space+Grotesk/about), and [SIL Open Font License](https://openfontlicense.org/open-font-license-official-text/).
