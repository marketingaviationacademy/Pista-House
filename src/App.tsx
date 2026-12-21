/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { GATEWAY_CONFIG } from './config/gatewayConfig';
import { BackgroundTechnicalGraphics, HeadingFlightPath } from './components/AviationDecorations';
import { StepCard } from './components/StepCard';
import { aviationAudio } from './lib/aviationAudio';

export default function App() {
  // Temporary in-memory state only — automatically resets to false on page refresh.
  // Never persisted to localStorage, sessionStorage, cookies, or a database.
  const [hasVisitedStepOne, setHasVisitedStepOne] = useState(false);

  useEffect(() => {
    // Attempt gentle cabin ambience on page opening.
    aviationAudio.tryStartAmbience();

    // If browser autoplay policy blocked startup audio, unlock cleanly on first gesture.
    const handleFirstGesture = () => {
      aviationAudio.unlockFromGesture();
    };

    window.addEventListener('pointerdown', handleFirstGesture, { once: true, passive: true });
    window.addEventListener('keydown', handleFirstGesture, { once: true, passive: true });

    return () => {
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
      aviationAudio.dispose();
    };
  }, []);

  const handleStepOneClick = () => {
    aviationAudio.playStepOneConfirm();
    setHasVisitedStepOne(true);
  };

  const handleStepTwoClick = () => {
    aviationAudio.playStepTwoConfirm();
  };

  return (
    <div className="relative min-h-[100dvh] lg:h-[100dvh] lg:overflow-hidden bg-white text-[#2F393F] flex flex-col">
      {/* Subtle light-grey technical aviation background line art */}
      <BackgroundTechnicalGraphics />

      {/* Main single-screen centered content frame */}
      <div className="relative z-10 flex flex-col flex-1 w-full max-w-[1040px] mx-auto px-5 sm:px-8 lg:px-10 py-6 sm:py-7 lg:py-6">
        {/* Header Zone */}
        <header className="flex flex-col items-center text-center shrink-0">
          <img
            src={GATEWAY_CONFIG.brand.logoPath}
            alt={GATEWAY_CONFIG.brand.logoAlt}
            className="h-9 sm:h-11 lg:h-12 w-auto object-contain select-none animate-fade-in-logo"
          />

          <h1 className="mt-4 sm:mt-5 lg:mt-5 text-[21px] sm:text-[26px] lg:text-[29px] font-bold tracking-[0.04em] text-[#2F393F] leading-tight text-balance animate-fade-in-heading">
            {GATEWAY_CONFIG.header.heading}
          </h1>

          <HeadingFlightPath />

          <p className="max-w-[540px] text-[13.5px] sm:text-[14.5px] lg:text-[15px] leading-[1.58] text-[#5C6870] text-balance animate-fade-in-subtitle">
            {GATEWAY_CONFIG.header.description}
          </p>
        </header>

        {/* Two Equal Side-by-Side Step Cards */}
        <main className="flex-1 flex items-center justify-center py-6 sm:py-7 lg:py-5 min-h-0">
          <section
            aria-label="Student Pilot Journey Steps"
            className="w-full grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-8 items-stretch"
          >
            <StepCard
              stepNumber={GATEWAY_CONFIG.steps.stepOne.numberLabel}
              title={GATEWAY_CONFIG.steps.stepOne.title}
              description={GATEWAY_CONFIG.steps.stepOne.description}
              buttonLabel={GATEWAY_CONFIG.steps.stepOne.buttonLabel}
              imagePath={GATEWAY_CONFIG.steps.stepOne.imagePath}
              imageAlt={GATEWAY_CONFIG.steps.stepOne.imageAlt}
              href={GATEWAY_CONFIG.steps.stepOne.href}
              isVisited={hasVisitedStepOne}
              visitedLabel={GATEWAY_CONFIG.steps.stepOne.visitedLabel}
              entranceClassName="animate-card-one"
              onStepClick={handleStepOneClick}
            />

            <StepCard
              stepNumber={GATEWAY_CONFIG.steps.stepTwo.numberLabel}
              title={GATEWAY_CONFIG.steps.stepTwo.title}
              description={GATEWAY_CONFIG.steps.stepTwo.description}
              buttonLabel={GATEWAY_CONFIG.steps.stepTwo.buttonLabel}
              imagePath={GATEWAY_CONFIG.steps.stepTwo.imagePath}
              imageAlt={GATEWAY_CONFIG.steps.stepTwo.imageAlt}
              href={GATEWAY_CONFIG.steps.stepTwo.href}
              isAttentionActive={hasVisitedStepOne}
              entranceClassName="animate-card-two"
              onStepClick={handleStepTwoClick}
            />
          </section>
        </main>

        {/* Minimal Footer */}
        <footer className="text-center shrink-0 pt-2 lg:pt-1 animate-footer-in">
          <p className="text-[11px] sm:text-[11.5px] font-semibold tracking-[0.16em] text-[#4C5860]">
            {GATEWAY_CONFIG.footer.tagline}
          </p>
          <p className="mt-1 text-[11.5px] sm:text-[12px] text-[#7D8890]">
            {GATEWAY_CONFIG.footer.attribution}
          </p>
        </footer>
      </div>
    </div>
  );
}
