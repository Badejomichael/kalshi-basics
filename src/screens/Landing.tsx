"use client";

import { motion } from "framer-motion";
import { FiArrowRight, FiInfo } from "react-icons/fi";

type LandingProps = {
  onStart: () => void;
};

export default function Landing({ onStart }: LandingProps) {
  return (
    <div className="min-h-screen bg-[#0B0B0B] text-white flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-xl"
      >
        {/* Logo */}
        <div className="flex items-center gap-3 mb-10">
          <div className="h-10 w-10 rounded bg-[#00E5A0] flex items-center justify-center">
            <span className="text-black font-bold text-lg">K</span>
          </div>
          <span className="text-lg font-semibold tracking-tight">
            Kalshi Basics
          </span>
        </div>

        {/* Main Card */}
        <div className="bg-[#111111] border border-[#1F2937] rounded-2xl p-8 shadow-lg">
          <h1 className="text-3xl font-semibold leading-tight mb-4">
            An Interactive Demo
          </h1>

          <p className="text-gray-400 text-sm leading-relaxed mb-8">
            Learn how Kalshi’s event contracts work from forming an opinion to
            understanding outcomes using a simple, simulated example.
          </p>

          {/* Key Points */}
          <div className="space-y-4 mb-10">
            <div className="flex items-start gap-3">
              <FiInfo className="text-[#00E5A0] mt-1" />
              <p className="text-sm text-gray-300">
                Event contracts let you trade on whether a specific event will
                happen — <span className="text-white"><b>Yes</b> or <b>No</b></span>.
              </p>
            </div>

            <div className="flex items-start gap-3">
              <FiInfo className="text-[#00E5A0] mt-1" />
              <p className="text-sm text-gray-300">
                Prices represent the market’s collective estimate of probability.
              </p>
            </div>

            <div className="flex items-start gap-3">
              <FiInfo className="text-[#00E5A0] mt-1" />
              <p className="text-sm text-gray-300">
                This demo uses simulated prices — no real money or live markets.
              </p>
            </div>
          </div>

          {/* CTA */}
          <motion.button
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            onClick={onStart}
            className="w-full flex items-center justify-center gap-2 bg-[#00E5A0] text-black font-medium py-3 rounded-lg transition-colors hover:bg-[#00d18f]"
          >
            Start Demo
            <FiArrowRight />
          </motion.button>
        </div>

        {/* Footer Disclaimer */}
        <p className="text-xs text-gray-500 mt-6 text-center">
          Educational demo only. No real trading or financial advice.
        </p>
      </motion.div>
    </div>
  );
}
