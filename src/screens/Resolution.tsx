"use client";

import Card from "@/components/Card";
import StepHeader from "@/components/StepHeader";
import Button from "@/components/Button";
import { motion } from "framer-motion";
import { FiCheckCircle } from "react-icons/fi";

type ResolutionProps = {
  onRestart: () => void;
};

export default function Resolution({ onRestart }: ResolutionProps) {
  return (
    <div className="min-h-screen bg-[#0B0B0B] text-white flex items-center justify-center px-6">
      <Card className="w-full max-w-xl text-center">
        <StepHeader
          title="How markets resolve"
          subtitle="Every Kalshi market has a clear outcome based on real-world data."
        />

        {/* Outcome Icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="flex justify-center my-8"
        >
          <FiCheckCircle size={48} className="text-[#00E5A0]" />
        </motion.div>

        {/* Resolution Explanation */}
        <div className="space-y-4 mb-10">
          <p className="text-sm text-gray-300 leading-relaxed">
            When the event’s outcome becomes known, the market resolves
            to either YES or NO based on predefined rules.
          </p>

          <p className="text-sm text-gray-300 leading-relaxed">
            If the market resolves YES, each YES contract pays out $1.
            If it resolves NO, YES contracts expire worthless.
          </p>

          <p className="text-sm text-gray-400 leading-relaxed">
            Resolution is based on public, verifiable data sources
            not opinions or market prices.
          </p>
        </div>

        {/* Closing Statement */}
        <div className="bg-[#0F172A] border border-[#1F2937] rounded-xl p-4 mb-10">
          <p className="text-sm text-gray-300 leading-relaxed">
            That’s the full lifecycle of an event contract from opinion,
            to price discovery, to final resolution.
          </p>
        </div>

        {/* Restart */}
        <Button onClick={onRestart}>
          Restart demo
        </Button>
      </Card>
    </div>
  );
}
