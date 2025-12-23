"use client";

import { motion } from "framer-motion";

type SliderProps = {
  value: number; // 0–100
  onChange: (value: number) => void;
};

export default function Slider({ value, onChange }: SliderProps) {
  return (
    <div className="w-full">
      {/* Value Display */}
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-gray-400">
          Implied probability
        </span>
        <motion.span
          key={value}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="text-sm font-medium text-white"
        >
          {value}%
        </motion.span>
      </div>

      {/* Slider Track */}
      <div className="relative">
        <div className="h-2 w-full rounded-full bg-[#1F2937]" />

        {/* Filled Track */}
        <motion.div
          className="absolute top-0 left-0 h-2 rounded-full bg-[#00E5A0]"
          style={{ width: `${value}%` }}
        />

        {/* Native Input (Invisible) */}
        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="
            absolute top-[-6px] left-0
            w-full h-6
            opacity-0 cursor-pointer
          "
        />

        {/* Thumb */}
        <motion.div
          className="
            absolute top-1/2
            h-4 w-4
            rounded-full
            bg-black
            border-2 border-[#00E5A0]
            -translate-y-1/2
          "
          style={{ left: `calc(${value}% - 8px)` }}
        />
      </div>

      {/* Helper Text */}
      <p className="mt-3 text-xs text-gray-500">
        Higher probability means a higher price for a YES contract.
      </p>
    </div>
  );
}
