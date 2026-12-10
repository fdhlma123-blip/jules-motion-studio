import React from "react";
import {Composition} from "remotion";
import {MainVideo} from "./MainVideo";
export const RemotionRoot:React.FC=()=> <Composition id="MainVideo" component={MainVideo} durationInFrames={1251} fps={30} width={1080} height={1920}/>;
