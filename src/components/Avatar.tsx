import type { User } from "@/lib/features/userSlice";

const sizes = {
  sm: "h-14 w-14 text-lg",
  lg: "h-72 w-full text-6xl",
};

type Props = {
  user: User;
  size: keyof typeof sizes;
  className?: string;
};

export default function Avatar({ user, size, className = "" }: Props) {
  const classes = `${sizes[size]} shrink-0 object-cover ${className}`;

  if (user.profileImage) {
    return (
      // Users can link images from any website, which next/image can't allow
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={user.profileImage}
        alt={`${user.firstName} ${user.lastName}`}
        draggable={false}
        className={classes}
      />
    );
  }

  const initials = `${user.firstName[0] ?? ""}${user.lastName[0] ?? ""}`;
  return (
    <div
      className={`${classes} flex items-center justify-center bg-pink-100 font-bold text-pink-600`}
    >
      {initials.toUpperCase()}
    </div>
  );
}
