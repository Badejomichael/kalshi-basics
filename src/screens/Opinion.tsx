"use client";

import { motion } from "framer-motion";
import Card from "@/components/Card";
import StepHeader from "@/components/StepHeader";
import Button from "@/components/Button";
import { FiCheck } from "react-icons/fi";
import { useState } from "react";

type OpinionProps = {
  onNext: () => void;
  onBack: () => void;
};

export default function Opinion({ onNext, onBack }: OpinionProps) {
  const [selection, setSelection] = useState<"yes" | "no" | null>(null);

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-white flex items-center justify-center px-6">
      <Card className="w-full max-w-xl">
        <StepHeader
          title="Start with an opinion"
          subtitle="There’s no right or wrong answer. This just represents what you think."
          onBack={onBack}
        />

        {/* Question */}
        <h3 className="text-lg font-medium mb-6">
          Do you think Bitcoin will hit $200k by 2026?
        </h3>

        {/* Options */}
        <div className="space-y-4 mb-10">
          {/* YES */}
          <motion.button
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setSelection("yes")}
            className={`
              w-full flex items-center justify-between
              border rounded-xl p-4
              transition-colors
              ${
                selection === "yes"
                  ? "border-[#00E5A0] bg-[#0f1f1a]"
                  : "border-[#1F2937] hover:border-gray-500"
              }
            `}
          >
            <span className="text-sm font-medium">Yes, I think it will</span>
            {selection === "yes" && (
              <FiCheck className="text-[#00E5A0]" />
            )}
          </motion.button>

          {/* NO */}
          <motion.button
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setSelection("no")}
            className={`
              w-full flex items-center justify-between
              border rounded-xl p-4
              transition-colors
              ${
                selection === "no"
                  ? "border-[#00E5A0] bg-[#0f1f1a]"
                  : "border-[#1F2937] hover:border-gray-500"
              }
            `}
          >
            <span className="text-sm font-medium">
              No, I don’t think so
            </span>
            {selection === "no" && (
              <FiCheck className="text-[#00E5A0]" />
            )}
          </motion.button>
        </div>

        {/* Continue */}
        <Button
          onClick={onNext}
          disabled={!selection}
        >
          Continue
        </Button>
      </Card>
    </div>
  );
}
