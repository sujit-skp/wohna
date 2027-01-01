import React from "react";
import { Composition, registerRoot } from "remotion";
import { PROMO_SECONDS, WohnaPromo } from "./Promo";

export const Root: React.FC = () => {
  return (
    <Composition
      id="WohnaPromo"
      component={WohnaPromo}
      durationInFrames={Math.round(PROMO_SECONDS * 30)}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};

registerRoot(Root);
