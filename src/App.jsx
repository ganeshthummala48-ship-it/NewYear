import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { bansuriAudio } from './utils/bansuriAudio';
import { customSongAudio } from './utils/songAudio';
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
  const [trackMode, setTrackMode] = useState('song'); // 'song' (uploaded MP3) | 'bansuri'
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [volume, setVolume] = useState(0.65);
  const [finaleOpen, setFinaleOpen] = useState(false);

  const getEngine = (mode) => (mode === 'song' ? customSongAudio : bansuriAudio);

  // Sync volume & clean up on unmount
  useEffect(() => {
    customSongAudio.setVolume(volume);
    bansuriAudio.setVolume(volume * 0.6);
    return () => {
      customSongAudio.stopImmediate();
      bansuriAudio.pause();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleToggleMusic = async () => {
    const engine = getEngine(trackMode);
    if (isMusicPlaying) {
      engine.pause();
      setIsMusicPlaying(false);
    } else {
      const ok = await engine.play();
      setIsMusicPlaying(ok);
    }
  };

  const handleSwitchTrack = async (nextMode) => {
    if (nextMode === trackMode) return;
    // Pause previous track smoothly before starting the new one
    if (trackMode === 'song') customSongAudio.stopImmediate();
    else bansuriAudio.pause();

    setTrackMode(nextMode);
    const nextEngine = getEngine(nextMode);
    nextEngine.setVolume(nextMode === 'song' ? volume : volume * 0.6);
    if (isMusicPlaying) {
      const ok = await nextEngine.play();
      setIsMusicPlaying(ok);
    }
  };

  const handleVolumeChange = (val) => {
    setVolume(val);
    customSongAudio.setVolume(val);
    bansuriAudio.setVolume(val * 0.6);
  };

  const handleStartSong = () => {
    // Called synchronously inside the click gesture on "Open Your Surprise"
    if (isMusicPlaying) return;
    const engine = getEngine(trackMode);
    if (engine.isPlaying) {
      setIsMusicPlaying(true);
      return;
    }
    const playPromise = engine.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then((ok) => {
          if (ok) setIsMusicPlaying(true);
        })
        .catch(() => {
          // Remains available via the floating play/pause button
        });
    }
  };

  const handleOpenSurprise = () => {
    setOpened(true);
    handleStartSong();
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-root">
        {/* Top-left delicate Krishna & couple whisper */}
        <a href="#opening" className="brand-whisper" aria-label="Back to top">
          <PeacockFeatherIcon size={16} />
          <span>Shouri &amp; Ganesh</span>
        </a>

        {/* Global floating music pill (Our Song default + Bansuri switcher) */}
        <MusicPlayer
          isPlaying={isMusicPlaying}
          onToggle={handleToggleMusic}
          volume={volume}
          onVolumeChange={handleVolumeChange}
          trackMode={trackMode}
          onSwitchTrack={handleSwitchTrack}
        />

        {/* Subtle chapter indicator dots on desktop & floating bottom bar on phones */}
        <SectionNav visible={opened} />

        {/* Ambient floating rose petals & click stardust */}
        <DivineAtmosphere />

        <main>
          <OpeningExperience
            opened={opened}
            onOpen={handleOpenSurprise}
            onStartSong={handleStartSong}
          />
          <SpecialMessageSection />
          <LoveGardenSection
            isMusicPlaying={isMusicPlaying}
            onToggleMusic={handleToggleMusic}
            trackMode={trackMode}
          />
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
