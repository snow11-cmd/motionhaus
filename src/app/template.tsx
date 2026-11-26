/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import type { ReactNode } from "react";

/**
 * Re-mounts on every navigation, so each inner page plays its own entrance
 * instead of snapping into place.
 */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="mh-page-enter">{children}</div>;
}
