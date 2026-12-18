"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";
import UserCard from "@/components/UserCard";
import type { User } from "@/lib/features/userSlice";

export type SwipeStatus = "interested" | "ignored";

// How far (in pixels) a card must be dragged to count as a swipe
const SWIPE_DISTANCE = 120;
const FLY_OUT_MS = 250;

type Props = {
  user: User;
  // Returns false if the request failed, so the card comes back
  onSwipe: (status: SwipeStatus) => Promise<boolean>;
};

export default function SwipeCard({ user, onSwipe }: Props) {
  const [offsetX, setOffsetX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);
  const startX = useRef(0);

  const swipe = async (status: SwipeStatus) => {
    if (isLeaving) return;
    setIsLeaving(true);
    setOffsetX(status === "interested" ? 600 : -600);

    await new Promise((resolve) => setTimeout(resolve, FLY_OUT_MS));
    const succeeded = await onSwipe(status);

    if (!succeeded) {
      setOffsetX(0);
      setIsLeaving(false);
    }
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (isLeaving) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    startX.current = event.clientX;
    setIsDragging(true);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setOffsetX(event.clientX - startX.current);
  };

  const handlePointerUp = () => {
    if (!isDragging) return;
    setIsDragging(false);

    if (offsetX > SWIPE_DISTANCE) swipe("interested");
    else if (offsetX < -SWIPE_DISTANCE) swipe("ignored");
    else setOffsetX(0);
  };

  // Arrow keys work too: left to ignore, right for interested
  const handleKey = useEffectEvent((event: KeyboardEvent) => {
    if (event.key === "ArrowRight") swipe("interested");
    if (event.key === "ArrowLeft") swipe("ignored");
  });

  useEffect(() => {
    const listener = (event: KeyboardEvent) => handleKey(event);
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, []);

  const progress = Math.min(Math.abs(offsetX) / SWIPE_DISTANCE, 1);

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{
          transform: `translateX(${offsetX}px) rotate(${offsetX / 15}deg)`,
          transition: isDragging
            ? "none"
            : `transform ${FLY_OUT_MS}ms ease-out`,
        }}
        className="relative w-full max-w-sm cursor-grab touch-none select-none active:cursor-grabbing"
      >
        <UserCard user={user} />
        <span
          style={{ opacity: offsetX > 0 ? progress : 0 }}
          className="absolute top-6 left-6 -rotate-12 rounded-lg border-4 border-green-500 px-3 py-1 text-2xl font-extrabold text-green-500"
        >
          INTERESTED
        </span>
        <span
          style={{ opacity: offsetX < 0 ? progress : 0 }}
          className="absolute top-6 right-6 rotate-12 rounded-lg border-4 border-red-500 px-3 py-1 text-2xl font-extrabold text-red-500"
        >
          NOPE
        </span>
      </div>

      <div className="flex w-full max-w-sm gap-3">
        <button
          onClick={() => swipe("ignored")}
          disabled={isLeaving}
          className="flex-1 rounded-full border border-zinc-300 bg-white py-3 font-medium text-zinc-700 hover:border-zinc-400 disabled:opacity-50"
        >
          Ignore
        </button>
        <button
          onClick={() => swipe("interested")}
          disabled={isLeaving}
          className="flex-1 rounded-full bg-pink-600 py-3 font-medium text-white hover:bg-pink-700 disabled:opacity-50"
        >
          Interested
        </button>
      </div>
      <p className="text-xs text-zinc-500">
        Drag the card, or use the ← and → keys
      </p>
    </div>
  );
}
