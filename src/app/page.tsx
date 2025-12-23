"use client";

import { useState } from "react";

// Screens
import Landing from "@/screens/Landing";
import Opinion from "@/screens/Opinion";
import Pricing from "@/screens/Pricing";
import Trade from "@/screens/Trade";
import Resolution from "@/screens/Resolution";

export default function HomePage() {
  const [step, setStep] = useState(0);

  const next = () => setStep((s) => s + 1);
  const back = () => setStep((s) => Math.max(0, s - 1));
  const restart = () => setStep(0);

  return (
    <>
      {step === 0 && <Landing onStart={next} />}

      {step === 1 && (
        <Opinion
          onNext={next}
          onBack={back}
        />
      )}

      {step === 2 && (
        <Pricing
          onNext={next}
          onBack={back}
        />
      )}

      {step === 3 && (
        <Trade
          onNext={next}
          onBack={back}
        />
      )}

      {step === 4 && (
        <Resolution
          onRestart={restart}
        />
      )}
    </>
  );
}
