import Link from "next/link";

type Props = {
  href?: string;
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
  disabled?: boolean;
};

export function OutlinedButton({
  href,
  children,
  onClick,
  type = "button",
  className = "",
  disabled = false,
}: Props) {
  const cls = `outlined-btn ${className}`;
  if (href) {
    return (
      <Link href={href} className={cls} aria-disabled={disabled || undefined} tabIndex={disabled ? -1 : undefined}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} className={cls} disabled={disabled}>
      {children}
    </button>
  );
}
