"use client";
import React from "react";
import { WavyBackground } from "../ui/wavy-background";

export function WavyBackgroundDemo() {
  return (
    <WavyBackground className="w-full pb-8">
      <p className="text-2xl md:text-4xl lg:text-7xl text-white font-bold inter-var text-center">
        SENSE ORIGINAL
      </p>
      <p className="text-base md:text-lg mt-4 text-white font-normal inter-var text-center">
        be original and buy original
      </p>
    </WavyBackground>
  );
}
