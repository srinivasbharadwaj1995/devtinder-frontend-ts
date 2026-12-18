"use client";

import { useState } from "react";
import UserCard from "@/components/UserCard";
import { api, getErrorMessage } from "@/lib/api";
import { setUser, type User } from "@/lib/features/userSlice";
import { useAppDispatch } from "@/lib/hooks";

const inputClass =
  "rounded-lg border border-zinc-300 px-3 py-2 font-normal outline-none focus:border-pink-600";
const labelClass = "flex flex-col gap-1 text-sm font-medium";

const toForm = (user: User) => ({
  firstName: user.firstName,
  lastName: user.lastName,
  profileImage: user.profileImage ?? "",
  about: user.about ?? "",
  age: user.age?.toString() ?? "",
  gender: user.gender ?? "",
  location: user.location ?? "",
  skills: user.skills?.join(", ") ?? "",
});

export default function ProfileForm({ user }: { user: User }) {
  const dispatch = useAppDispatch();
  const [form, setForm] = useState(() => toForm(user));
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const skills = form.skills
    .split(",")
    .map((skill) => skill.trim())
    .filter(Boolean);

  const preview: User = {
    ...user,
    ...form,
    age: form.age ? Number(form.age) : undefined,
    skills,
  };

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
    setMessage("");
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setMessage("");
    setIsSaving(true);

    try {
      const response = await api.patch<{ user: User }>("/user/profile", {
        firstName: form.firstName,
        lastName: form.lastName,
        profileImage: form.profileImage,
        about: form.about,
        location: form.location,
        skills,
        // Leave these out when empty, because the backend rejects blank values
        ...(form.age && { age: Number(form.age) }),
        ...(form.gender && { gender: form.gender }),
      });
      dispatch(setUser(response.data.user));
      setMessage("Profile saved");
    } catch (error) {
      setError(getErrorMessage(error));
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="flex w-full max-w-4xl flex-col items-center gap-8 md:flex-row md:items-start">
      <form
        onSubmit={handleSubmit}
        className="flex w-full max-w-md flex-col gap-4 rounded-2xl bg-white p-8 shadow-sm"
      >
        <h1 className="text-2xl font-bold">Edit profile</h1>

        <div className="flex gap-3">
          <label className={`${labelClass} flex-1`}>
            First name
            <input
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
              required
              minLength={2}
              maxLength={50}
              className={`${inputClass} w-full`}
            />
          </label>
          <label className={`${labelClass} flex-1`}>
            Last name
            <input
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
              required
              minLength={2}
              maxLength={50}
              className={`${inputClass} w-full`}
            />
          </label>
        </div>

        <label className={labelClass}>
          Photo URL
          <input
            type="url"
            name="profileImage"
            value={form.profileImage}
            onChange={handleChange}
            placeholder="https://..."
            className={inputClass}
          />
        </label>

        <div className="flex gap-3">
          <label className={`${labelClass} flex-1`}>
            Age
            <input
              type="number"
              name="age"
              value={form.age}
              onChange={handleChange}
              min={18}
              max={100}
              className={`${inputClass} w-full`}
            />
          </label>
          <label className={`${labelClass} flex-1`}>
            Gender
            <select
              name="gender"
              value={form.gender}
              onChange={handleChange}
              className={`${inputClass} w-full bg-white`}
            >
              <option value="">Prefer not to say</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </label>
        </div>

        <label className={labelClass}>
          Location
          <input
            name="location"
            value={form.location}
            onChange={handleChange}
            maxLength={100}
            className={inputClass}
          />
        </label>

        <label className={labelClass}>
          Skills
          <input
            name="skills"
            value={form.skills}
            onChange={handleChange}
            placeholder="React, Node.js, MongoDB"
            className={inputClass}
          />
          <span className="font-normal text-zinc-500">
            Separate with commas, up to 10
          </span>
        </label>

        <label className={labelClass}>
          About
          <textarea
            name="about"
            value={form.about}
            onChange={handleChange}
            rows={4}
            maxLength={500}
            className={inputClass}
          />
        </label>

        {error && (
          <p role="alert" className="text-sm text-red-600">
            {error}
          </p>
        )}
        {message && (
          <p role="status" className="text-sm text-green-600">
            {message}
          </p>
        )}

        <button
          type="submit"
          disabled={isSaving}
          className="rounded-full bg-pink-600 py-2 font-medium text-white hover:bg-pink-700 disabled:opacity-50"
        >
          {isSaving ? "Saving..." : "Save profile"}
        </button>
      </form>

      <div className="flex w-full max-w-sm flex-col gap-2">
        <p className="text-sm font-medium text-zinc-500">
          Preview: how others see you
        </p>
        <UserCard user={preview} />
      </div>
    </div>
  );
}
