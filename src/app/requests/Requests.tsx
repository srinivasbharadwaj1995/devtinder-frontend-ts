"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import UserSummary from "@/components/UserSummary";
import { api, getErrorMessage } from "@/lib/api";
import { fetchRequests, removeRequest } from "@/lib/features/requestsSlice";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";

type Review = "accepted" | "rejected";

export default function Requests() {
  const dispatch = useAppDispatch();
  const { requests, status, error } = useAppSelector((state) => state.requests);
  const [busyId, setBusyId] = useState("");
  const [actionError, setActionError] = useState("");
  const [lastMatch, setLastMatch] = useState("");

  // Always load fresh requests when the page opens
  useEffect(() => {
    dispatch(fetchRequests());
  }, [dispatch]);

  const handleReview = async (
    requestId: string,
    review: Review,
    name: string,
  ) => {
    setBusyId(requestId);
    setActionError("");
    setLastMatch("");

    try {
      await api.post(`/request/review/${review}/${requestId}`);
      dispatch(removeRequest(requestId));
      if (review === "accepted") setLastMatch(name);
    } catch (error) {
      setActionError(getErrorMessage(error));
    } finally {
      setBusyId("");
    }
  };

  if (status === "error") {
    return (
      <div className="flex flex-col items-center gap-3">
        <p className="text-red-600">{error}</p>
        <button
          onClick={() => dispatch(fetchRequests())}
          className="rounded-full border border-zinc-300 px-4 py-2 text-sm"
        >
          Try again
        </button>
      </div>
    );
  }

  const isFirstLoad = status !== "ready" && requests.length === 0;

  return (
    <div className="flex w-full max-w-2xl flex-col gap-4">
      <h1 className="text-2xl font-bold">Requests</h1>

      {lastMatch && (
        <p
          role="status"
          className="rounded-lg bg-green-50 px-4 py-3 text-sm text-green-700"
        >
          You and {lastMatch} are now connected.{" "}
          <Link href="/connections" className="font-medium underline">
            See your connections
          </Link>
        </p>
      )}
      {actionError && (
        <p role="alert" className="text-sm text-red-600">
          {actionError}
        </p>
      )}

      {isFirstLoad && <p className="text-zinc-500">Loading requests...</p>}

      {status === "ready" && requests.length === 0 && (
        <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
          <p className="font-medium">No pending requests</p>
          <p className="text-sm text-zinc-500">
            When someone is interested in you, they&apos;ll show up here.
          </p>
        </div>
      )}

      <ul className="flex flex-col gap-3">
        {requests.map(({ _id, fromUserId: sender }) => (
          <li
            key={_id}
            className="flex flex-col gap-4 rounded-2xl bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between"
          >
            <UserSummary user={sender} />
            <div className="flex shrink-0 gap-2">
              <button
                onClick={() => handleReview(_id, "rejected", sender.firstName)}
                disabled={busyId === _id}
                className="rounded-full border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:border-zinc-400 disabled:opacity-50"
              >
                Reject
              </button>
              <button
                onClick={() => handleReview(_id, "accepted", sender.firstName)}
                disabled={busyId === _id}
                className="rounded-full bg-pink-600 px-4 py-2 text-sm font-medium text-white hover:bg-pink-700 disabled:opacity-50"
              >
                Accept
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
