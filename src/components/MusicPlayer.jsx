import React, { useState } from 'react';
import { Volume2, VolumeX, Play, Pause, Music } from 'lucide-react';

export default function MusicPlayer({
  isPlaying,
  onToggle,
  volume,
  onVolumeChange,
  trackMode,
  onSwitchTrack,
}) {
  const [showPopover, setShowPopover] = useState(false);
  const [prevVolume, setPrevVolume] = useState(volume || 0.6);

  const label = trackMode === 'song' ? 'Our Song' : 'Bansuri';
  const subLabel =
    trackMode === 'song'
      ? isPlaying
        ? 'Playing · For Shouri ❤️'
        : 'Tap to play our song'
      : isPlaying
        ? 'Playing · Raag Bhupali'
        : 'Tap to play gently';

  const handleVolumeBtnClick = () => {
    setShowPopover((v) => !v);
  };

  const handleMuteToggle = () => {
    if (volume > 0) {
      setPrevVolume(volume);
      onVolumeChange(0);
    } else {
      onVolumeChange(prevVolume || 0.6);
    }
  };

  return (
    <div className="music-pill-anchor" role="region" aria-label="Background music control">
      <div className="music-pill">
        <button
          type="button"
          className="music-pill-toggle"
          onClick={onToggle}
          aria-label={isPlaying ? `Pause ${label}` : `Play ${label}`}
          title={isPlaying ? `Pause ${label}` : `Play ${label}`}
        >
          {isPlaying ? <Pause size={14} /> : <Play size={14} style={{ marginLeft: '2px' }} />}
        </button>

        <div className="music-pill-meta">
          <span className="music-pill-title">{label}</span>
          <span className="music-pill-sub">{subLabel}</span>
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
            max="1"
            step="0.02"
            value={volume}
            onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
            aria-label="Music volume"
          />
        </div>

        {/* Volume & track selector popover button (identical control on PC & phone!) */}
        <button
          type="button"
          className="music-vol-btn"
          onClick={handleVolumeBtnClick}
          aria-label="Music settings and volume"
          aria-expanded={showPopover}
          title="Volume & switch track"
        >
          {volume === 0 || !isPlaying ? <VolumeX size={15} /> : <Volume2 size={15} />}
        </button>
      </div>

      {/* Sleek expandable audio popover — volume slider, mute, and Our Song ↔ Bansuri switch */}
      {showPopover && (
        <div className="music-popover">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="music-mobile-popover-label">
              Volume · {Math.round(volume * 100)}%
            </span>
            <button
              type="button"
              onClick={handleMuteToggle}
              style={{
                fontSize: '0.68rem',
                color: 'var(--blush)',
                padding: '0.15rem 0.45rem',
                borderRadius: '999px',
                border: '1px solid rgba(247, 183, 200, 0.3)',
              }}
            >
              {volume === 0 ? 'Unmute' : 'Mute'}
            </button>
          </div>

          <input
            type="range"
            min="0"
            max="1"
            step="0.02"
            value={volume}
            onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
            aria-label="Music volume slider"
          />

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '0.4rem',
              marginTop: '0.2rem',
            }}
          >
            <button
              type="button"
              className={`music-track-chip ${trackMode === 'song' ? 'active' : ''}`}
              onClick={() => onSwitchTrack('song')}
            >
              <Music size={11} />
              <span>Our Song</span>
            </button>
            <button
              type="button"
              className={`music-track-chip ${trackMode === 'bansuri' ? 'active' : ''}`}
              onClick={() => onSwitchTrack('bansuri')}
            >
              <Music size={11} />
              <span>Bansuri</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
