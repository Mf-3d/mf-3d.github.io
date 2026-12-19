"use client";

import { useEffect, useState } from "react";

type RobotColor = "blue" | "orange" | "green";

type RobotAnimation = "sit" | "look-right" | "hear-left" | "peek";

type RobotState = "waiting" | "loading" | "playing";

type RobotProps = {
  color: RobotColor;
  width?: number;
};

type VideoSlot = 0 | 1;

type VideoState = RobotAnimation | null;

const ANIMATIONS: RobotAnimation[] = ["sit", "look-right", "hear-left", "peek"];

const MIN_WAIT_SECONDS = 3;
const MAX_WAIT_SECONDS = 8;

const SCALE = 2;

const VIDEO_SLOTS: VideoSlot[] = [0, 1];

const robotMediaStyle = {
  width: "100%",
  position: "absolute" as const,
  left: 0,
  bottom: 0,
  transform: `scale(${SCALE})`,
  transformOrigin: "center bottom",
  objectFit: "contain" as const,
};

function getNextSlot(slot: VideoSlot): VideoSlot {
  return slot === 0 ? 1 : 0;
}

function getRandomAnimation(previous: RobotAnimation | null): RobotAnimation {
  const candidates = ANIMATIONS.filter((item) => item !== previous);

  return candidates[Math.floor(Math.random() * candidates.length)];
}

function getRandomWaitTime(): number {
  return (
    MIN_WAIT_SECONDS + Math.random() * (MAX_WAIT_SECONDS - MIN_WAIT_SECONDS)
  );
}

export function Robot({ color, width = 64 }: RobotProps) {
  const [state, setState] = useState<RobotState>("waiting");
  const [previousAnimation, setPreviousAnimation] =
    useState<RobotAnimation | null>(null);
  const [activeSlot, setActiveSlot] = useState<VideoSlot>(0);
  const [hasStarted, setHasStarted] = useState(false);

  const [videos, setVideos] = useState<[VideoState, VideoState]>([null, null]);

  useEffect(() => {
    if (state === "playing" || state === "loading") {
      return;
    }

    const waitSeconds = getRandomWaitTime();

    const timeout = window.setTimeout(() => {
      const nextAnimation = getRandomAnimation(previousAnimation);

      const nextSlot = getNextSlot(activeSlot);

      setPreviousAnimation(nextAnimation);

      setVideos((current) => {
        const next: [VideoState, VideoState] = [...current];
        next[nextSlot] = nextAnimation;
        return next;
      });

      setState("loading");
    }, waitSeconds * 1000);

    return () => window.clearTimeout(timeout);
  }, [state, previousAnimation, activeSlot]);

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
      {!hasStarted && (
        <img src={`${basePath}/idle.png`} alt="" style={robotMediaStyle} />
      )}

      {VIDEO_SLOTS.map((slot) => {
        const video = videos[slot];

        return (
          <video
            key={slot}
            src={video ? `${basePath}/${video}.webm` : undefined}
            muted
            playsInline
            preload="auto"
            onCanPlay={async (event) => {
              if (slot === activeSlot || state !== "loading") {
                return;
              }

              const video = event.currentTarget;

              try {
                await video.play();

                if ("requestVideoFrameCallback" in video) {
                  await new Promise<void>((resolve) => {
                    video.requestVideoFrameCallback(() => {
                      video.requestVideoFrameCallback(() => resolve());
                    });
                  });
                }

                setActiveSlot(slot);
                setHasStarted(true);
                setState("playing");
              } catch (error) {
                console.error("Robot video playback failed:", error);
              }
            }}
            onEnded={() => {
              if (slot === activeSlot) {
                setState("waiting");
              }
            }}
            style={{
              ...robotMediaStyle,
              opacity: slot === activeSlot ? 1 : 0,
              visibility: slot === activeSlot ? "visible" : "hidden",
            }}
          />
        );
      })}
    </div>
  );
}
