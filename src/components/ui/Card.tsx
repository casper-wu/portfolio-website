"use client";

import React from "react";
import Link from "next/link";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
}

export default function Card({
  children,
  className = "",
  href,
  onClick,
}: CardProps) {
  const baseClass = `block h-full border border-ink/20 bg-paper transition-colors hover:border-ink ${
    href || onClick ? "cursor-pointer" : ""
  } ${className}`;

  if (href) {
    return (
      <Link href={href} className={baseClass}>
        {children}
      </Link>
    );
  }

  return (
    <div className={baseClass} onClick={onClick}>
      {children}
    </div>
  );
}
