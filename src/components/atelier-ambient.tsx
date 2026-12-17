"use client";

import ForestScene from "./forest-scene-client";

export function AtelierAmbient() {
  return (
    <div className="atelier-ambient" aria-hidden="true">
      <ForestScene variant="quiet" />
    </div>
  );
}
