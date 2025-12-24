"use client";

import { useState, useMemo } from "react";
import Card from "@/components/Card";
import StepHeader from "@/components/StepHeader";
import Button from "@/components/Button";
import { motion } from "framer-motion";

type TradeProps = {
  onNext: () => void;
  onBack: () => void;
};

export default function Trade({ onNext, onBack }: TradeProps) {
  const yesPrice = 62; // cents
  const [amount, setAmount] = useState(20);

  const shares = useMemo(() => {
    return Math.floor((amount * 100) / yesPrice);
  }, [amount, yesPrice]);

  const maxPayout = useMemo(() => {
    return shares;
  }, [shares]);

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-white flex items-center justify-center px-6">
      <Card className="w-full max-w-xl">
        <StepHeader
          title="Simulate a trade"
          subtitle="See what buying a YES contract looks like using a safe, simulated example."
          onBack={onBack}
        />

        {/* Market Summary */}
        <div className="mb-8">
          <p className="text-sm text-gray-400 mb-2">Market</p>
          <p className="text-base font-medium">
            Do you think Bitcoin will hit $200k by 2026?
          </p>
        </div>

        {/* Contract Type Badge */}
        <div className="inline-flex items-center gap-2 text-xs text-gray-400 mb-6">
          <span className="px-2 py-0.5 rounded bg-[#00E5A0]/10 text-[#00E5A0]">
            YES contract
          </span>
          Simulated trade
        </div>

        {/* Trade Input */}
        <div className="mb-10">
          <label className="block text-sm text-gray-400 mb-2">
            Amount to spend
          </label>

          <div className="flex items-center gap-3">
            <span className="text-lg">$</span>
            <input
              type="number"
              min={1}
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="
                w-full bg-[#111111]
                border border-[#1F2937]
                rounded-lg px-4 py-3
                text-white text-sm
                focus:outline-none focus:border-[#00E5A0]
              "
            />
          </div>
        </div>

        {/* Trade Breakdown */}
        <div className="space-y-4 mb-10">
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Price (YES)</span>
            <span>{yesPrice}¢</span>
          </div>

          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Contracts purchased</span>
            <motion.span
              key={shares}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              {shares}
            </motion.span>
          </div>

          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Maximum payout</span>
            <span>${maxPayout}</span>
          </div>

          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Maximum loss</span>
            <span>${amount}</span>
          </div>
        </div>

        {/* Outcome Explanation */}
        <div className="bg-[#0F172A] border border-[#1F2937] rounded-xl p-4 mb-10">
          <p className="text-sm text-gray-300 leading-relaxed">
            If the event happens, each YES contract pays out $1.
            If it doesn’t, the contracts expire worthless.
            Your maximum loss is limited to the amount you spend.
          </p>
        </div>

        {/* Continue */}
        <Button onClick={onNext}>
          See how this resolves
        </Button>
      </Card>
    </div>
  );
}
