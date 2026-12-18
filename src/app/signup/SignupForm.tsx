"use client";

import { useState } from "react";
import { api, getErrorMessage } from "@/lib/api";
import { setUser, type User } from "@/lib/features/userSlice";
import { useAppDispatch } from "@/lib/hooks";

const inputClass =
  "rounded-lg border border-zinc-300 px-3 py-2 font-normal outline-none focus:border-pink-600";

const initialForm = {
  firstName: "",
  lastName: "",
  email: "",
  password: "",
};

export default function SignupForm() {
  const dispatch = useAppDispatch();
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // One handler for every input: the input's name says which field to update
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const response = await api.post<{ user: User }>("/auth/signup", form);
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
      <h1 className="text-2xl font-bold">Create your account</h1>

      <div className="flex gap-3">
        <label className="flex flex-1 flex-col gap-1 text-sm font-medium">
          First name
          <input
            name="firstName"
            value={form.firstName}
            onChange={handleChange}
            required
            minLength={2}
            maxLength={50}
            autoComplete="given-name"
            className={`${inputClass} w-full`}
          />
        </label>
        <label className="flex flex-1 flex-col gap-1 text-sm font-medium">
          Last name
          <input
            name="lastName"
            value={form.lastName}
            onChange={handleChange}
            required
            minLength={2}
            maxLength={50}
            autoComplete="family-name"
            className={`${inputClass} w-full`}
          />
        </label>
      </div>

      <label className="flex flex-col gap-1 text-sm font-medium">
        Email
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          required
          autoComplete="email"
          className={inputClass}
        />
      </label>

      <label className="flex flex-col gap-1 text-sm font-medium">
        Password
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          required
          minLength={6}
          autoComplete="new-password"
          className={inputClass}
        />
        <span className="font-normal text-zinc-500">At least 6 characters</span>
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
        {isLoading ? "Creating account..." : "Sign up"}
      </button>
    </form>
  );
}
