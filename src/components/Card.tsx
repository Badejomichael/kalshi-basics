"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";

type CardProps = {
  children: ReactNode;
  className?: string;
  animated?: boolean;
};

export default function Card({
  children,
  className = "",
  animated = true,
}: CardProps) {
  const Wrapper = animated ? motion.div : "div";

  return (
    <Wrapper
      {...(animated && {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4, ease: "easeOut" },
      })}
      className={`
        bg-[#111111]
        border border-[#1F2937]
        rounded-2xl
        p-8
        shadow-lg
        ${className}
      `}
    >
      {children}
    </Wrapper>
  );
}
