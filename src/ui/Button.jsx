import React from "react";
import { Link } from "react-router-dom";

function Button({
  children,
  disabled = false,
  to,
  type = "button",
  variant = "primary",
  onClick,
}) {
  const base =
    "bg-yellow-500 text-sm focus:outline-none cursor-pointer focus:ring focus:ring-yellow-300 focus:ring-offset-2 hover:bg-yellow-300 transition-colors duration-300 tracking-wide rounded-full uppercase font-semibold text-stone-800 inline-block";

  const styles = {
    primary: base + " md:py-4 md:px-6 py-3 px-4",
    small: base + " text-sm py-2 px-4 md:px-5 md:py-2.5",
    round: base + " text-sm py-1 px-2.5 md:px-3.5 md:py-2 ",
    secondary:
      " focus:outline-none focus:text-stone-800 text-sm border-2 focus:bg-stone-300 border-stone-300 disabled:cursor-not-allowed focus:ring focus:ring-stone-200 hover:text-stone-800 focus:ring-offset-2 hover:bg-stone-300 transition-colors duration-300 tracking-wide rounded-full px-4 py-2.5 md:px-6 md:py-4 font-semibold text-stone-800 inline-block",
  };

  // Link variant
  if (to) {
    return (
      <Link to={to} className={styles[variant]}>
        {children}
      </Link>
    );
  }

  if (onClick)
    return (
      <button
        type={type}
        disabled={disabled}
        onClick={onClick}
        className={styles[variant]}
      >
        {children}
      </button>
    );

  // Real button (this is the critical fix)
  return (
    <button type={type} disabled={disabled} className={styles[variant]}>
      {children}
    </button>
  );
}

export default Button;
