import React, { useState } from 'react';
import { Volume2, VolumeX, Play, Pause } from 'lucide-react';

export default function MusicPlayer({ isPlaying, onToggle, volume, onVolumeChange }) {
  const [showMobileVolume, setShowMobileVolume] = useState(false);
  const [prevVolume, setPrevVolume] = useState(volume || 0.32);

  const handleVolumeBtnClick = () => {
    if (window.innerWidth <= 900) {
      setShowMobileVolume((v) => !v);
      return;
    }
    if (volume > 0) {
      setPrevVolume(volume);
      onVolumeChange(0);
    } else {
      onVolumeChange(prevVolume || 0.32);
    }
  };

  return (
    <div className="music-pill-anchor" role="region" aria-label="Bansuri background melody control">
      <div className="music-pill">
        <button
          type="button"
          className="music-pill-toggle"
          onClick={onToggle}
          aria-label={isPlaying ? 'Pause Bansuri melody' : 'Play Bansuri melody'}
          title={isPlaying ? 'Pause Bansuri melody' : 'Play serene Raag Bhupali Bansuri melody'}
        >
          {isPlaying ? <Pause size={14} /> : <Play size={14} style={{ marginLeft: '2px' }} />}
        </button>

        <div className="music-pill-meta">
          <span className="music-pill-title">Bansuri</span>
          <span className="music-pill-sub">
            {isPlaying ? 'Playing · Raag Bhupali' : 'Tap to play'}
          </span>
        </div>

        <div className={`music-eq ${isPlaying ? 'playing' : ''}`} aria-hidden="true">
          <span />
          <span />
          <span />
        </div>

        {/* Desktop inline volume slider */}
        <div className="music-volume-wrap">
          <input
            type="range"
            min="0"
            max="0.8"
            step="0.02"
            value={volume}
            onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
            aria-label="Melody volume"
          />
        </div>

        {/* Volume toggle button (mutes on desktop, opens slider popover on phones/tablets) */}
        <button
          type="button"
          className="music-vol-btn"
          onClick={handleVolumeBtnClick}
          aria-label="Adjust melody volume"
          aria-expanded={showMobileVolume}
          title="Volume"
        >
          {volume === 0 || !isPlaying ? <VolumeX size={15} /> : <Volume2 size={15} />}
        </button>
      </div>

      {/* Mobile expandable volume slider so phones have identical controls to PC */}
      {showMobileVolume && (
        <div className="music-mobile-popover">
          <span className="music-mobile-popover-label">
            Bansuri Volume · {Math.round((volume / 0.8) * 100)}%
          </span>
          <input
            type="range"
            min="0"
            max="0.8"
            step="0.02"
            value={volume}
            onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
            aria-label="Mobile melody volume"
          />
        </div>
      )}
    </div>
  );
}
