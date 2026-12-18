import Avatar from "./Avatar";
import { getDetails } from "./UserSummary";
import type { User } from "@/lib/features/userSlice";

export default function UserCard({ user }: { user: User }) {
  const details = getDetails(user);

  return (
    <div className="w-full max-w-sm overflow-hidden rounded-2xl bg-white shadow-sm">
      <Avatar user={user} size="lg" />
      <div className="flex flex-col gap-2 p-5">
        <h2 className="text-xl font-bold">
          {user.firstName} {user.lastName}
        </h2>
        {details && (
          <p className="text-sm capitalize text-zinc-500">{details}</p>
        )}
        {user.about && <p className="text-zinc-700">{user.about}</p>}
        {user.skills && user.skills.length > 0 && (
          <ul className="flex flex-wrap gap-2">
            {user.skills.map((skill) => (
              <li
                key={skill}
                className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700"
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
