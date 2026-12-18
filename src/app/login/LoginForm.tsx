"use client";

import { useState } from "react";
import { api, getErrorMessage } from "@/lib/api";
import { setUser, type User } from "@/lib/features/userSlice";
import { useAppDispatch } from "@/lib/hooks";

export default function LoginForm() {
  const dispatch = useAppDispatch();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const response = await api.post<{ user: User }>("/auth/login", {
        email,
        password,
      });
      dispatch(setUser(response.data.user));
    } catch (error) {
      setError(getErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full max-w-sm flex-col gap-4 rounded-2xl bg-white p-8 shadow-sm"
    >
      <h1 className="text-2xl font-bold">Welcome back</h1>

      <label className="flex flex-col gap-1 text-sm font-medium">
        Email
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
          autoComplete="email"
          className="rounded-lg border border-zinc-300 px-3 py-2 font-normal outline-none focus:border-pink-600"
        />
      </label>

      <label className="flex flex-col gap-1 text-sm font-medium">
        Password
        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
          autoComplete="current-password"
          className="rounded-lg border border-zinc-300 px-3 py-2 font-normal outline-none focus:border-pink-600"
        />
      </label>

      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={isLoading}
        className="rounded-full bg-pink-600 py-2 font-medium text-white hover:bg-pink-700 disabled:opacity-50"
      >
        {isLoading ? "Logging in..." : "Log in"}
      </button>
    </form>
  );
}
