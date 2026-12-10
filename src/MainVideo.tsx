import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const MainVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0B0F19",
        justifyContent: "center",
        alignItems: "center",
        direction: "rtl",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          color: "#F8FAFC",
          fontSize: 72,
          fontWeight: 800,
          transform: `scale(${scale})`,
          textAlign: "center",
          padding: "0 60px",
        }}
      >
        استوديو الموشن جرافيك جاهز
      </div>
    </AbsoluteFill>
  );
};
