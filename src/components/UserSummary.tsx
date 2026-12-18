import Avatar from "./Avatar";
import type { User } from "@/lib/features/userSlice";

export const getDetails = (user: User) =>
  [user.age, user.gender, user.location].filter(Boolean).join(" · ");

export default function UserSummary({ user }: { user: User }) {
  const details = getDetails(user);

  return (
    <div className="flex min-w-0 gap-4">
      <Avatar user={user} size="sm" className="rounded-full" />
      <div className="flex min-w-0 flex-col gap-1">
        <h2 className="font-bold">
          {user.firstName} {user.lastName}
        </h2>
        {details && (
          <p className="text-sm capitalize text-zinc-500">{details}</p>
        )}
        {user.about && (
          <p className="line-clamp-2 text-sm text-zinc-700">{user.about}</p>
        )}
        {user.skills && user.skills.length > 0 && (
          <ul className="flex flex-wrap gap-1.5">
            {user.skills.map((skill) => (
              <li
                key={skill}
                className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-700"
              >
                {skill}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
