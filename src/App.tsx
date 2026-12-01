/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PracticeAreasSection } from './components/PracticeAreasSection';
import { TherapeuticJourneySection } from './components/TherapeuticJourneySection';
import { AboutSection } from './components/AboutSection';
import { LocationModalitySection } from './components/LocationModalitySection';
import { CtaBannerSection } from './components/CtaBannerSection';
import { Footer } from './components/Footer';
import { SchedulingModal } from './components/SchedulingModal';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [presetModality, setPresetModality] = useState<'Presencial' | 'Online' | undefined>(
    undefined
  );
  const [presetTopic, setPresetTopic] = useState<string | undefined>(undefined);

  const handleOpenSchedule = (modality?: 'Presencial' | 'Online', topic?: string) => {
    setPresetModality(modality);
    setPresetTopic(topic);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#182B32] text-[#F3F1ED]">
      <CustomCursor />

      <Navbar onOpenSchedule={(modality) => handleOpenSchedule(modality)} />

      <main className="flex-1">
        <HeroSection onOpenSchedule={() => handleOpenSchedule()} />
        <PracticeAreasSection onOpenSchedule={handleOpenSchedule} />
        <TherapeuticJourneySection />
        <AboutSection />
        <LocationModalitySection onOpenSchedule={(modality) => handleOpenSchedule(modality)} />
        <CtaBannerSection onOpenSchedule={() => handleOpenSchedule()} />
      </main>

      <Footer />

      <SchedulingModal
        isOpen={modalOpen}
        initialModality={presetModality}
        initialTopic={presetTopic}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
