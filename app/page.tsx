"use client";

import { useState } from 'react';
import ScoreComponent, { PlayerTheme, themeStyles } from '@/components/Score';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, RotateCcw, UserPlus, UserMinus, X, ChevronRight } from 'lucide-react';

const THEMES: PlayerTheme[] = ['white', 'yellow', 'blue', 'red'];

type Player = {
  id: string;
  name: string;
  score: number;
  avg: number;
  theme: PlayerTheme;
};

export default function Home() {
  const [players, setPlayers] = useState<Player[]>([
    { id: 'p1', name: 'Player 1', score: 0, avg: 0, theme: 'white' },
    { id: 'p2', name: 'Player 2', score: 0, avg: 0, theme: 'yellow' }
  ]);
  const [inn, setInn] = useState(0);
  const [currentTurnIndex, setCurrentTurnIndex] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleScoreChange = (playerIndex: number, amount: number) => {
    setPlayers(prev => prev.map((player, idx) => {
      if (idx === playerIndex) {
        return {
          ...player,
          score: Math.max(0, player.score + amount)
        };
      }
      return player;
    }));
  };

  const handleNameChange = (playerIndex: number, newName: string) => {
    setPlayers(prev => prev.map((player, idx) => 
      idx === playerIndex ? { ...player, name: newName } : player
    ));
  };

  const handleNextTurn = (playerIndex: number) => {
    if (playerIndex !== currentTurnIndex) return;

    if (currentTurnIndex === players.length - 1) {
      const newInn = inn + 1;
      setInn(newInn);
      setPlayers(prev => prev.map(p => ({
        ...p,
        avg: newInn > 0 ? p.score / newInn : 0
      })));
      setCurrentTurnIndex(0);
    } else {
      setCurrentTurnIndex(currentTurnIndex + 1);
    }
  };

  const addPlayer = () => {
    if (players.length >= 4) return;
    const newPlayer: Player = {
      id: `p${Date.now()}`,
      name: `Player ${players.length + 1}`,
      score: 0,
      avg: 0,
      theme: THEMES[players.length]
    };
    setPlayers([...players, newPlayer]);
    setIsMenuOpen(false);
  };

  const removePlayer = () => {
    if (players.length <= 2) return;
    setPlayers(players.slice(0, -1));
    if (currentTurnIndex >= players.length - 1) {
      setCurrentTurnIndex(0);
    }
    setIsMenuOpen(false);
  };

  const restartGame = () => {
    setPlayers(prev => prev.map(p => ({ ...p, score: 0, avg: 0 })));
    setInn(0);
    setCurrentTurnIndex(0);
    setIsMenuOpen(false);
  };

  const gridClasses = players.length === 2 
    ? "grid grid-cols-1 md:grid-cols-2 grid-rows-2 md:grid-rows-1 h-screen"
    : "grid grid-cols-2 grid-rows-2 h-screen";

  return (
    <div className={`w-screen relative overflow-hidden bg-zinc-950 font-sans ${gridClasses}`}>
      
      {players.map((player, index) => (
        <div key={player.id} className={players.length === 3 && index === 2 ? "md:col-span-2 relative" : "relative"}>
            <ScoreComponent 
                name={player.name}
                value={player.score} 
                avg={player.avg}
                isTurn={currentTurnIndex === index}
                theme={player.theme}
                onScoreChange={(amount) => handleScoreChange(index, amount)}
                onNameChange={(newName) => handleNameChange(index, newName)}
            />
        </div>
      ))}

      {/* Innings Indicator - Compact Pill at Top Center */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-40 pointer-events-none">
        <motion.div 
            key={inn}
            initial={{ y: -20, opacity: 0, scale: 0.9 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            className="bg-black/90 backdrop-blur-md border border-white/10 shadow-2xl rounded-full px-4 py-1.5 flex items-center justify-center gap-2 min-w-[100px]"
        >
            <span className="text-white/60 text-[10px] md:text-xs font-semibold uppercase tracking-widest">Innings</span>
            <span className="text-white text-base md:text-lg font-black tabular-nums">{inn}</span>
        </motion.div>
      </div>

      {/* Global Next Turn Button - Dead Center */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50">
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleNextTurn(currentTurnIndex)}
            className={`group flex items-center gap-1 md:gap-2 px-6 py-3 md:px-8 md:py-4 rounded-full font-bold text-lg md:text-2xl shadow-2xl border-4 border-black/10 backdrop-blur-md transition-colors ${themeStyles[players[currentTurnIndex].theme].btnTurn}`}
        >
            Qua lượt
            <ChevronRight className="w-5 h-5 md:w-6 md:h-6 transition-transform group-hover:translate-x-1" strokeWidth={3} />
        </motion.button>
      </div>

      {/* Hamburger Menu Button */}
      <div className="absolute top-4 left-4 z-50">
        <button 
            onClick={() => setIsMenuOpen(true)}
            className="p-2 md:p-3 bg-black/60 hover:bg-black/80 backdrop-blur-md rounded-full text-white transition-colors shadow-lg"
        >
            <Menu className="w-5 h-5 md:w-6 md:h-6" />
        </button>
      </div>

      {/* Hamburger Menu Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
            <>
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setIsMenuOpen(false)}
                    className="absolute inset-0 bg-black/60 backdrop-blur-sm z-50"
                />
                <motion.div 
                    initial={{ x: -300 }}
                    animate={{ x: 0 }}
                    exit={{ x: -300 }}
                    transition={{ type: "spring", damping: 25, stiffness: 200 }}
                    className="absolute top-0 left-0 bottom-0 w-72 bg-zinc-900 border-r border-white/10 shadow-2xl z-50 p-6 flex flex-col"
                >
                    <div className="flex justify-between items-center mb-8">
                        <h2 className="text-white text-xl font-bold">Menu Tùy chọn</h2>
                        <button onClick={() => setIsMenuOpen(false)} className="p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-full transition-colors">
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="flex flex-col gap-4">
                        <button onClick={restartGame} className="flex items-center gap-3 w-full p-4 bg-white/5 hover:bg-white/10 text-white rounded-xl transition-colors font-medium text-left">
                            <RotateCcw className="w-5 h-5" />
                            Khởi động lại (Restart)
                        </button>

                        {players.length < 4 && (
                            <button onClick={addPlayer} className="flex items-center gap-3 w-full p-4 bg-white/5 hover:bg-white/10 text-white rounded-xl transition-colors font-medium text-left">
                                <UserPlus className="w-5 h-5" />
                                Thêm người chơi
                            </button>
                        )}

                        {players.length > 2 && (
                            <button onClick={removePlayer} className="flex items-center gap-3 w-full p-4 bg-white/5 hover:bg-red-500/20 text-red-400 hover:text-red-300 rounded-xl transition-colors font-medium text-left">
                                <UserMinus className="w-5 h-5" />
                                Xóa người chơi
                            </button>
                        )}
                    </div>
                </motion.div>
            </>
        )}
      </AnimatePresence>

      {/* Dividers */}
      <div className="absolute inset-0 pointer-events-none z-30 hidden md:flex items-center justify-center">
          <div className="h-full w-px bg-black/10 absolute" />
          {players.length > 2 && <div className="w-full h-px bg-black/10 absolute" />}
      </div>
    </div>
  );
}
