"use client";

import { FiArrowLeft } from "react-icons/fi";
import { motion } from "framer-motion";

type StepHeaderProps = {
  title: string;
  subtitle?: string;
  onBack?: () => void;
};

export default function StepHeader({
  title,
  subtitle,
  onBack,
}: StepHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="mb-8"
    >
      {/* Back button */}
      {onBack && (
        <button
          onClick={onBack}
          className="mb-4 flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
        >
          <FiArrowLeft />
          Back
        </button>
      )}

      {/* Title */}
      <h2 className="text-2xl font-semibold tracking-tight mb-2">
        {title}
      </h2>

      {/* Subtitle */}
      {subtitle && (
        <p className="text-sm text-gray-400 leading-relaxed max-w-md">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
