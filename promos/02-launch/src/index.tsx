import React from "react";
import { Composition, registerRoot } from "remotion";
import { FPS, TOTAL } from "./kit";
import { Promo } from "./Promo";

const Root: React.FC = () => (
  <>
    <Composition id="WohnaPromo" component={Promo} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} defaultProps={{ audio: true }} />
  </>
);

registerRoot(Root);
