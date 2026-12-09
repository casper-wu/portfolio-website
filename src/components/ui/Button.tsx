import { forwardRef } from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
  children: React.ReactNode;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", children, className = "", ...props }, ref) => {
    const base =
      "inline-flex items-center justify-center gap-3 px-7 py-3.5 text-base font-medium rounded-none transition-colors duration-200 disabled:opacity-40 disabled:cursor-not-allowed";

    const variants = {
      primary: "bg-orange text-paper hover:bg-ink",
      secondary:
        "border border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-paper",
    };

    return (
      <button
        ref={ref}
        className={`${base} ${variants[variant]} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
export default Button;
