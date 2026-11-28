import React from "react";
import { Composition } from "remotion";
import { Scene } from "./Scene";
import cues from "../public/lipsync.json";

export const FPS = 30;
const duration = cues.metadata.duration + 0.8;

export const Root: React.FC = () => (
  <Composition
    id="LipSyncDemo"
    component={Scene}
    durationInFrames={Math.ceil(duration * FPS)}
    fps={FPS}
    width={720}
    height={1280}
  />
);
