import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Header from './components/Header';
import SoundCard from './components/SoundCard';
import Timer from './components/Timer';
import { Sound } from './types';
import { soundsData } from './data/sounds';

function App() {
  const [sounds, setSounds] = useState<Sound[]>(soundsData);
  const [masterVolume, setMasterVolume] = useState(70);

  const handleVolumeChange = (id: string, volume: number) => {
    setSounds(sounds.map(sound => 
      sound.id === id ? { ...sound, volume } : sound
    ));
  };

  const handlePlayPause = (id: string) => {
    setSounds(sounds.map(sound => 
      sound.id === id ? { ...sound, isPlaying: !sound.isPlaying } : sound
    ));
  };

  const activeSounds = sounds.filter(s => s.isPlaying).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-pink-900 text-white">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjAzIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-40"></div>
      
      <div className="relative z-10">
        <Header masterVolume={masterVolume} setMasterVolume={setMasterVolume} activeSounds={activeSounds} />
        
        <main className="container mx-auto px-4 py-8 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Timer />
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {sounds.map((sound, index) => (
              <motion.div
                key={sound.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <SoundCard
                  sound={sound}
                  onVolumeChange={handleVolumeChange}
                  onPlayPause={handlePlayPause}
                  masterVolume={masterVolume}
                />
              </motion.div>
            ))}
          </motion.div>

          <motion.div 
            className="mt-12 text-center text-white/60 text-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <p>Mix and match sounds to create your perfect focus environment</p>
          </motion.div>
        </main>
      </div>
    </div>
  );
}

export default App;
