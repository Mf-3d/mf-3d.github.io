"use client";

import { useEffect, useState } from "react";

type RobotColor = "blue" | "orange" | "green";

type RobotAnimation = "sit" | "look-right" | "hear-left" | "peek";

type RobotState = "initial" | "playing" | "waiting";

type RobotProps = {
  color: RobotColor;
  width?: number;
};

const ANIMATIONS: RobotAnimation[] = ["sit", "look-right", "hear-left", "peek"];

const MIN_WAIT_SECONDS = 3;
const MAX_WAIT_SECONDS = 8;

const SCALE = 2;

export function Robot({ color, width = 64 }: RobotProps) {
  const [state, setState] = useState<RobotState>("initial");
  const [animation, setAnimation] = useState<RobotAnimation | null>(null);
  const [previousAnimation, setPreviousAnimation] =
    useState<RobotAnimation | null>(null);

  useEffect(() => {
    if (state === "playing") {
      return;
    }

    const waitSeconds =
      MIN_WAIT_SECONDS + Math.random() * (MAX_WAIT_SECONDS - MIN_WAIT_SECONDS);

    const timeout = window.setTimeout(() => {
      const candidates = ANIMATIONS.filter(
        (item) => item !== previousAnimation,
      );

      const nextAnimation =
        candidates[Math.floor(Math.random() * candidates.length)];

      setPreviousAnimation(nextAnimation);
      setAnimation(nextAnimation);
      setState("playing");
    }, waitSeconds * 1000);

    return () => window.clearTimeout(timeout);
  }, [state, previousAnimation]);

  const basePath = `/clii/${color}`;

  return (
    <div
      style={{
        width,
        height: width,
        position: "relative",
        overflow: "hidden",
        display: "inline-block",
      }}
    >
      {state === "initial" && (
        <img
          src={`${basePath}/idle.png`}
          alt=""
          style={{
            width: "100%",
            position: "absolute",
            left: 0,
            bottom: 0,
            transform: `scale(${SCALE})`,
            transformOrigin: "center bottom",
            objectFit: "contain",
          }}
        />
      )}

      {animation !== null && (
        <video
          key={animation}
          src={`${basePath}/${animation}.webm`}
          autoPlay={state === "playing"}
          muted
          playsInline
          onEnded={() => setState("waiting")}
          style={{
            width: "100%",
            position: "absolute",
            left: 0,
            bottom: 0,
            transform: `scale(${SCALE})`,
            transformOrigin: "center bottom",
            objectFit: "contain",
          }}
        />
      )}
    </div>
  );
}
