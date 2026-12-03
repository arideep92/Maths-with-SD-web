# Maths with SD

Minimalist, editorial mathematics education platform for **Maths with SD** — focused on **ICSE** and **ISC** Mathematics, alongside **CBSE**, **WBBSE**, **WBCHSE**, **WBJEE**, and **JEE** preparation.

> *"Don't memorize mathematics. Understand it."*  
> *"Think. Explore. Solve."*

## Highlights

- **Apple-Inspired Editorial Design**: Typography-driven layout in monochrome `#050505` / `#141414` (default dark appearance) and `#FFFFFF` / `#F5F5F5` (light appearance), with persistent zero-flash theme switching.
- **Restrained 3D & Scroll Motion**: Subtle monochrome Three.js polyhedra in the Hero and GSAP `ScrollTrigger` transitions in Discover, plus live calculus tangent and quadratic equivalence demonstrations in Understand.
- **Clear Course Structure**: Prioritises ICSE (Classes 9–10) and ISC (Classes 11–12), with distinct sections for CBSE, WBBSE, WBCHSE (where offered), WBJEE, JEE Main, and JEE Advanced (subject to availability).
- **Direct WhatsApp Admissions**: Clean click-to-chat WhatsApp link with a prefilled enquiry message.

## Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Configuration (`.env.local`)

- `NEXT_PUBLIC_WHATSAPP_NUMBER`: Official WhatsApp number in international format without `+` (e.g. `9198XXXXXXXX`).
- `NEXT_PUBLIC_CONTACT_EMAIL`: Optional admissions email.
- `NEXT_PUBLIC_CONTACT_LOCATION`: Teaching center city/locality.

## Verification & Build

```bash
npm run lint
npm run typecheck
npm run build
npm run start
```
