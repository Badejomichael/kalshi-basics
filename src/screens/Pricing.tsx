"use client";

import { useState } from "react";
import Card from "@/components/Card";
import StepHeader from "@/components/StepHeader";
import Button from "@/components/Button";
import Slider from "@/components/Slider";
import { motion } from "framer-motion";

type PricingProps = {
  onNext: () => void;
  onBack: () => void;
};

export default function Pricing({ onNext, onBack }: PricingProps) {
  const [probability, setProbability] = useState(62);
  const noProbability = 100 - probability;

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-white flex items-center justify-center px-6">
      <Card className="w-full max-w-xl">
        <StepHeader
          title="How opinions become prices"
          subtitle="In event markets, prices reflect the market’s collective estimate of probability."
          onBack={onBack}
        />

        {/* Market Question */}
        <div className="mb-8">
          <p className="text-sm text-gray-400 mb-2">Market question</p>
          <p className="text-base font-medium">
            Do you think Bitcoin will hit $200k by 2026?
          </p>
        </div>

        {/* Price Display */}
        <div className="mb-10">
          <p className="text-sm text-gray-400 mb-3">Current market prices</p>

          <div className="flex items-end justify-between">
            {/* YES */}
            <div>
              <motion.div
                key={probability}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="text-4xl font-semibold tracking-tight"
              >
                YES {probability}¢
              </motion.div>

              <p className="text-sm text-gray-400 mt-1">
                ≈ {probability}% probability
              </p>
            </div>

            {/* NO */}
            <div className="text-right">
              <motion.div
                key={noProbability}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="text-lg font-medium text-gray-300"
              >
                NO {noProbability}¢
              </motion.div>

              <p className="text-xs text-gray-500 mt-1">
                ≈ {noProbability}% probability
              </p>
            </div>
          </div>
        </div>

        {/* Slider */}
        <div className="mb-10">
          <Slider value={probability} onChange={setProbability} />
        </div>

        {/* Explanation */}
        <div className="bg-[#0F172A] border border-[#1F2937] rounded-xl p-4 mb-10">
          <p className="text-sm text-gray-300 leading-relaxed">
            As traders buy and sell contracts, prices move to reflect
            how likely the market believes the event is to occur.
          </p>

          <p className="text-xs text-gray-500 mt-2">
            YES and NO prices always add up to $1.
          </p>
        </div>

        {/* Continue */}
        <Button onClick={onNext}>
          See how a trade works
        </Button>
      </Card>
    </div>
  );
}
