"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { FiLoader } from "react-icons/fi";

type ButtonVariant = "primary" | "secondary" | "ghost";

type ButtonProps = {
  children: ReactNode;
  onClick?: () => void;
  variant?: ButtonVariant;
  disabled?: boolean;
  loading?: boolean;
  className?: string;
};

export default function Button({
  children,
  onClick,
  variant = "primary",
  disabled = false,
  loading = false,
  className = "",
}: ButtonProps) {
  const baseStyles =
    "w-full flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-medium transition-colors focus:outline-none";

  const variants = {
    primary:
      "bg-[#00E5A0] text-black hover:bg-[#00d18f]",
    secondary:
      "bg-transparent border border-[#1F2937] text-white hover:bg-[#1F2937]",
    ghost:
      "bg-transparent text-gray-400 hover:text-white",
  };

  const disabledStyles =
    "opacity-50 cursor-not-allowed hover:bg-inherit";

  return (
    <motion.button
      whileHover={!disabled && !loading ? { y: -1 } : undefined}
      whileTap={!disabled && !loading ? { scale: 0.97 } : undefined}
      onClick={!disabled && !loading ? onClick : undefined}
      className={`
        ${baseStyles}
        ${variants[variant]}
        ${disabled || loading ? disabledStyles : ""}
        ${className}
      `}
    >
      {loading && (
        <FiLoader className="animate-spin" />
      )}
      {children}
    </motion.button>
  );
}
