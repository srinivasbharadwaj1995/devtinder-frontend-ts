"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { api, getErrorMessage } from "@/lib/api";
import { fetchFeed, removeFromFeed } from "@/lib/features/feedSlice";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import SwipeCard, { type SwipeStatus } from "./SwipeCard";

export default function Feed() {
  const dispatch = useAppDispatch();
  const { users, status, error, isEmpty } = useAppSelector(
    (state) => state.feed,
  );
  const [actionError, setActionError] = useState("");
  const [isSending, setIsSending] = useState(false);

  const currentUser = users[0];

  // Load the feed when the page opens, and again when this batch runs out
  const needsMore =
    status === "idle" || (status === "ready" && users.length === 0 && !isEmpty);

  useEffect(() => {
    if (needsMore && !isSending) {
      dispatch(fetchFeed());
    }
  }, [dispatch, needsMore, isSending]);

  const handleSwipe = async (requestStatus: SwipeStatus) => {
    if (!currentUser) return false;
    setActionError("");
    setIsSending(true);

    try {
      await api.post(`/request/send/${requestStatus}/${currentUser._id}`);
      dispatch(removeFromFeed(currentUser._id));
      return true;
    } catch (error) {
      setActionError(getErrorMessage(error));
      return false;
    } finally {
      setIsSending(false);
    }
  };

  if (status === "error") {
    return (
      <div className="flex flex-col items-center gap-3 text-center">
        <p className="text-red-600">{error}</p>
        <button
          onClick={() => dispatch(fetchFeed())}
          className="rounded-full border border-zinc-300 px-4 py-2 text-sm"
        >
          Try again
        </button>
      </div>
    );
  }

  if (!currentUser) {
    if (status !== "ready")
      return <p className="text-zinc-500">Loading developers...</p>;

    return (
      <div className="flex flex-col items-center gap-3 text-center">
        <h2 className="text-2xl font-bold">You&apos;re all caught up</h2>
        <p className="text-zinc-600">
          No new developers right now. Check back later.
        </p>
        <Link href="/profile" className="font-medium text-pink-600">
          Improve your profile meanwhile
        </Link>
      </div>
    );
  }

  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-3">
      {/* key: a fresh card (and drag state) for each person */}
      <SwipeCard
        key={currentUser._id}
        user={currentUser}
        onSwipe={handleSwipe}
      />
      {actionError && (
        <p role="alert" className="text-sm text-red-600">
          {actionError}
        </p>
      )}
    </div>
  );
}
