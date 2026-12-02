"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";

interface ButtonProps {
  path: string;
  icon: ReactNode;
  text: string;
  onClick?: () => void;
}
const Button = ({ path, icon, text, onClick }: ButtonProps) => {
  const pathname = usePathname();
  const isActive =
    path === "/" || path === "/dashboard"
      ? pathname === path
      : pathname === path || pathname.startsWith(`${path}/`);

  return (
    <div>
      <Link
        href={path}
        onClick={onClick}
        className={`px-4 py-3 w-full h-full rounded-xl inline-block transition-colors ${
          isActive ? "bg-[#EBEBEB]" : "bg-transparent hover:bg-[#EBEBEB]/60"
        }`}
      >
        <div className="flex items-center gap-4">
          {icon}
          <span className="font-mono font-semibold capitalize text-sm">
            {text}
          </span>
        </div>
      </Link>
    </div>
  );
};

export default Button;
