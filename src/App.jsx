import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { bansuriAudio } from './utils/bansuriAudio';
import DivineAtmosphere from './components/DivineAtmosphere';
import MusicPlayer from './components/MusicPlayer';
import SectionNav from './components/SectionNav';
import OpeningExperience from './components/OpeningExperience';
import SpecialMessageSection from './components/SpecialMessageSection';
import LoveGardenSection from './components/LoveGardenSection';
import JourneyTimelineSection from './components/JourneyTimelineSection';
import CountdownSection from './components/CountdownSection';
import ReasonsCardsSection from './components/ReasonsCardsSection';
import FutureDreamSection from './components/FutureDreamSection';
import HeartLetterSection from './components/HeartLetterSection';
import GrandFinaleOverlay from './components/GrandFinaleOverlay';
import { PeacockFeatherIcon } from './components/KrishnaMotifs';

export default function App() {
  const [opened, setOpened] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [volume, setVolume] = useState(0.32);
  const [finaleOpen, setFinaleOpen] = useState(false);

  // Cleanly stop audio if component unmounts
  useEffect(() => {
    bansuriAudio.setVolume(volume);
    return () => {
      bansuriAudio.pause();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleToggleMusic = async () => {
    if (isMusicPlaying) {
      bansuriAudio.pause();
      setIsMusicPlaying(false);
    } else {
      const ok = await bansuriAudio.play();
      setIsMusicPlaying(ok);
    }
  };

  const handleVolumeChange = (val) => {
    setVolume(val);
    bansuriAudio.setVolume(val);
  };

  const handleOpenSurprise = async () => {
    setOpened(true);
    // User explicitly clicked "Open Your Surprise", so unlock the serene Bansuri softly
    if (!isMusicPlaying) {
      try {
        const ok = await bansuriAudio.play();
        if (ok) setIsMusicPlaying(true);
      } catch {
        // Audio remains ready to toggle manually via the floating pill
      }
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-root">
        {/* Top-left delicate Krishna & couple whisper */}
        <a href="#opening" className="brand-whisper" aria-label="Back to top">
          <PeacockFeatherIcon size={16} />
          <span>Shouri &amp; Ganesh</span>
        </a>

        {/* Global floating Bansuri melody play/pause pill */}
        <MusicPlayer
          isPlaying={isMusicPlaying}
          onToggle={handleToggleMusic}
          volume={volume}
          onVolumeChange={handleVolumeChange}
        />

        {/* Subtle chapter indicator dots on desktop */}
        <SectionNav visible={opened} />

        {/* Ambient floating rose petals & click stardust */}
        <DivineAtmosphere />

        <main>
          <OpeningExperience opened={opened} onOpen={handleOpenSurprise} />
          <SpecialMessageSection />
          <LoveGardenSection isMusicPlaying={isMusicPlaying} onToggleMusic={handleToggleMusic} />
          <JourneyTimelineSection />
          <CountdownSection />
          <ReasonsCardsSection />
          <FutureDreamSection />
          <HeartLetterSection onTriggerFinale={() => setFinaleOpen(true)} />
        </main>

        <GrandFinaleOverlay open={finaleOpen} onClose={() => setFinaleOpen(false)} />
      </div>
    </MotionConfig>
  );
}
