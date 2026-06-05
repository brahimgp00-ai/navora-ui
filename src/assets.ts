// Hosted media assets (Cloudinary). Centralized so URLs live in one place.
// Images are delivered via f_auto/q_auto (Cloudinary negotiates WebP/AVIF per browser).
// The hero video uses DIRECT delivery URLs (not the Cloudinary player/iframe), capped to
// 1080p and quality-optimized, exposed as <source> elements behind a static poster.

const VIDEO_BASE = 'https://res.cloudinary.com/dlohdj45w/video/upload/q_auto:good,w_1920';

export const ASSETS = {
  // Home hero — atmospheric background + ambient loop (poster = heroBg)
  heroBg: 'https://res.cloudinary.com/dlohdj45w/image/upload/q_auto/f_auto/v1780677272/HERO-BG_eyljvl.webp',
  heroLoopWebm: `${VIDEO_BASE}/HERO-LOOP_drcpxn.webm`,
  heroLoopMp4: `${VIDEO_BASE}/HERO-LOOP_drcpxn.mp4`,

  // Work / Atelier — representative interface previews (device frame)
  workRiad: 'https://res.cloudinary.com/dlohdj45w/image/upload/q_auto/f_auto/v1780677279/WORK-RIAD_ukkvia.webp',
  workCouture: 'https://res.cloudinary.com/dlohdj45w/image/upload/q_auto/f_auto/v1780677277/WORK-COUTURE_ylhuzv.webp',
  workPortal: 'https://res.cloudinary.com/dlohdj45w/image/upload/q_auto/f_auto/v1780677279/WORK-PORTAL_ylgjcg.webp',

  // Industry landing hero side panels
  indHospitality: 'https://res.cloudinary.com/dlohdj45w/image/upload/q_auto/f_auto/v1780677273/IND-HOSP_hdk63j.webp',
  indRealestate: 'https://res.cloudinary.com/dlohdj45w/image/upload/q_auto/f_auto/v1780677269/IND-RE_piw4dj.webp',

  // Studio — craft / atmosphere
  studioCraft: 'https://res.cloudinary.com/dlohdj45w/image/upload/q_auto/f_auto/v1780677276/STUDIO-CRAFT_rnqnaq.webp',

  // Social / Open Graph (also referenced statically in index.html)
  ogCard: 'https://res.cloudinary.com/dlohdj45w/image/upload/q_auto/f_auto/v1780677267/OG-CARD_r12obb.webp'
} as const;
