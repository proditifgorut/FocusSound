import React from 'react';
import { Volume2, VolumeX, Headphones } from 'lucide-react';
import { motion } from 'framer-motion';

interface HeaderProps {
  masterVolume: number;
  setMasterVolume: (volume: number) => void;
  activeSounds: number;
}

const Header: React.FC<HeaderProps> = ({ masterVolume, setMasterVolume, activeSounds }) => {
  return (
    <header className="border-b border-white/10 backdrop-blur-md bg-white/5">
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <motion.div 
            className="flex items-center gap-3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/30">
              <Headphones className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
                Focus Sound
              </h1>
              <p className="text-sm text-white/60">Ambient sounds for better focus</p>
            </div>
          </motion.div>

          <motion.div 
            className="flex items-center gap-8"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
              <span className="text-sm font-medium">{activeSounds} Active</span>
            </div>

            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-2xl px-6 py-3 border border-white/20">
              {masterVolume === 0 ? (
                <VolumeX className="w-5 h-5 text-white/60" />
              ) : (
                <Volume2 className="w-5 h-5 text-white/60" />
              )}
              <input
                type="range"
                min="0"
                max="100"
                value={masterVolume}
                onChange={(e) => setMasterVolume(Number(e.target.value))}
                className="w-24 md:w-32 h-2 bg-white/20 rounded-lg appearance-none cursor-pointer accent-purple-500"
                style={{
                  background: `linear-gradient(to right, rgb(168 85 247) 0%, rgb(168 85 247) ${masterVolume}%, rgba(255,255,255,0.2) ${masterVolume}%, rgba(255,255,255,0.2) 100%)`
                }}
              />
              <span className="text-sm font-medium min-w-[2rem] text-right">{masterVolume}%</span>
            </div>
          </motion.div>
        </div>
      </div>
    </header>
  );
};

export default Header;
