/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

export const CONTACT = {
  email: "abdouosmani1dz@gmail.com",
  instagram: "https://www.instagram.com/i_zgq",
  telegram: "https://t.me/ROBIN_TM",
} as const;

export function mailto(subject: string) {
  return `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}`;
}
