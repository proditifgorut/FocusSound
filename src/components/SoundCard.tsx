import React, { useRef, useEffect, useState } from 'react';
import { Play, Pause, Volume2, VolumeX, CloudRain, Waves, Coffee, Trees, Flame, Zap, Wind, Moon } from 'lucide-react';
import { motion } from 'framer-motion';
import { Sound } from '../types';

interface SoundCardProps {
  sound: Sound;
  onVolumeChange: (id: string, volume: number) => void;
  onPlayPause: (id: string) => void;
  masterVolume: number;
}

const iconMap: { [key: string]: React.ElementType } = {
  CloudRain,
  Waves,
  Coffee,
  Trees,
  Flame,
  Zap,
  Wind,
  Moon
};

const SoundCard: React.FC<SoundCardProps> = ({ sound, onVolumeChange, onPlayPause, masterVolume }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const IconComponent = iconMap[sound.icon];

  useEffect(() => {
    if (audioRef.current) {
      const adjustedVolume = (sound.volume / 100) * (masterVolume / 100);
      audioRef.current.volume = adjustedVolume;
    }
  }, [sound.volume, masterVolume]);

  useEffect(() => {
    if (sound.isPlaying && audioRef.current) {
      setIsLoading(true);
      audioRef.current.play().catch(err => {
        console.error('Error playing audio:', err);
        setIsLoading(false);
      });
    } else if (!sound.isPlaying && audioRef.current) {
      audioRef.current.pause();
      setIsLoading(false);
    }
  }, [sound.isPlaying]);

  const handleCanPlay = () => {
    setIsLoading(false);
  };

  return (
    <motion.div
      className="relative group"
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      <div className={`relative rounded-2xl overflow-hidden backdrop-blur-sm border transition-all duration-300 ${
        sound.isPlaying 
          ? 'bg-white/15 border-white/30 shadow-xl shadow-purple-500/20' 
          : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20'
      }`}>
        <div className={`absolute inset-0 bg-gradient-to-br ${sound.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
        
        <div className="relative p-6">
          <div className="flex items-start justify-between mb-4">
            <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${sound.color} flex items-center justify-center shadow-lg transition-transform duration-300 ${
              sound.isPlaying ? 'scale-110' : 'group-hover:scale-105'
            }`}>
              {IconComponent && <IconComponent className="w-7 h-7 text-white" />}
            </div>
            
            <button
              onClick={() => onPlayPause(sound.id)}
              disabled={isLoading}
              className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${
                sound.isPlaying
                  ? `bg-gradient-to-br ${sound.color} shadow-lg hover:shadow-xl`
                  : 'bg-white/10 hover:bg-white/20 border border-white/20'
              } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : sound.isPlaying ? (
                <Pause className="w-5 h-5 text-white" />
              ) : (
                <Play className="w-5 h-5 text-white ml-0.5" />
              )}
            </button>
          </div>

          <h3 className="text-lg font-semibold mb-4">{sound.name}</h3>

          <div className="flex items-center gap-3">
            {sound.volume === 0 ? (
              <VolumeX className="w-4 h-4 text-white/40 flex-shrink-0" />
            ) : (
              <Volume2 className="w-4 h-4 text-white/40 flex-shrink-0" />
            )}
            <input
              type="range"
              min="0"
              max="100"
              value={sound.volume}
              onChange={(e) => onVolumeChange(sound.id, Number(e.target.value))}
              className="flex-1 h-2 bg-white/20 rounded-lg appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, rgb(168 85 247) 0%, rgb(168 85 247) ${sound.volume}%, rgba(255,255,255,0.2) ${sound.volume}%, rgba(255,255,255,0.2) 100%)`
              }}
            />
            <span className="text-xs font-medium text-white/60 min-w-[2rem] text-right">
              {sound.volume}%
            </span>
          </div>
        </div>

        {sound.isPlaying && (
          <motion.div
            className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 to-pink-500"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.5 }}
          />
        )}
      </div>

      {sound.audioUrl && (
        <audio
          ref={audioRef}
          src={sound.audioUrl}
          loop
          preload="metadata"
          onCanPlay={handleCanPlay}
        />
      )}
    </motion.div>
  );
};

export default SoundCard;
