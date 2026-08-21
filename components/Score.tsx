import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Pencil } from 'lucide-react';
import { cn } from '../lib/utils';

export type PlayerTheme = 'white' | 'yellow' | 'blue' | 'red';

interface ScoreProps {
    name: string;
    value: number;
    avg: number;
    isTurn: boolean;
    theme: PlayerTheme;
    onScoreChange: (amount: number) => void;
    onNextTurn: () => void;
    onNameChange: (newName: string) => void;
}

const themeStyles = {
    white: {
        bg: "bg-slate-50",
        text: "text-slate-900",
        scoreText: "text-slate-900",
        btnPlus: "bg-white/80 hover:bg-white text-slate-800",
        btnMinus: "bg-slate-200/50 hover:bg-slate-200 text-slate-600",
        avg: "bg-slate-200 text-slate-700",
        btnTurn: "bg-slate-900 text-white hover:bg-slate-800"
    },
    yellow: {
        bg: "bg-gradient-to-br from-amber-400 to-yellow-500",
        text: "text-amber-950",
        scoreText: "text-black",
        btnPlus: "bg-black/10 hover:bg-black/20 text-amber-950",
        btnMinus: "bg-black/5 hover:bg-black/10 text-amber-900/80",
        avg: "bg-amber-600/20 text-amber-900",
        btnTurn: "bg-black text-white hover:bg-gray-900"
    },
    blue: {
        bg: "bg-gradient-to-br from-blue-400 to-blue-600",
        text: "text-blue-950",
        scoreText: "text-white",
        btnPlus: "bg-white/20 hover:bg-white/30 text-white",
        btnMinus: "bg-black/10 hover:bg-black/20 text-blue-100",
        avg: "bg-black/20 text-blue-50",
        btnTurn: "bg-white text-blue-900 hover:bg-blue-50"
    },
    red: {
        bg: "bg-gradient-to-br from-rose-400 to-rose-600",
        text: "text-rose-950",
        scoreText: "text-white",
        btnPlus: "bg-white/20 hover:bg-white/30 text-white",
        btnMinus: "bg-black/10 hover:bg-black/20 text-rose-100",
        avg: "bg-black/20 text-rose-50",
        btnTurn: "bg-white text-rose-900 hover:bg-rose-50"
    }
};

export default function ScoreComponent({ name, value, avg, isTurn, theme, onScoreChange, onNextTurn, onNameChange }: ScoreProps) {
    const currentTheme = themeStyles[theme];
    const [isEditingName, setIsEditingName] = useState(false);
    const [editName, setEditName] = useState(name);

    useEffect(() => {
        setEditName(name);
    }, [name]);

    const handleNameSubmit = () => {
        setIsEditingName(false);
        if (editName.trim()) {
            onNameChange(editName.trim());
        } else {
            setEditName(name);
        }
    };

    return (
        <div className={cn(
            "relative w-full h-full flex flex-col justify-center items-center transition-colors duration-500 overflow-hidden",
            currentTheme.bg,
            currentTheme.text
        )}>
            {/* Turn Indicator Overlay (Darkens the side when not their turn) */}
            <AnimatePresence>
                {!isTurn && (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-black/30 z-10 pointer-events-none"
                    />
                )}
            </AnimatePresence>

            {/* Container for all content with safe padding */}
            <div className="relative z-20 w-full h-full flex flex-col items-center justify-between pt-12 md:pt-16 pb-6 md:pb-8 min-h-0">
                {/* Editable Player Name */}
                <div className="w-full px-4 flex justify-center items-center shrink-0 min-h-[48px]">
                {isEditingName ? (
                    <div className="flex items-center gap-2 bg-black/10 backdrop-blur-md rounded-full px-4 py-1.5 shadow-inner">
                        <input
                            type="text"
                            value={editName}
                            onChange={(e) => setEditName(e.target.value)}
                            onBlur={handleNameSubmit}
                            onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
                            className={cn("bg-transparent outline-none text-center font-bold text-lg md:text-xl w-32 md:w-48 placeholder-black/30", currentTheme.text)}
                            autoFocus
                        />
                    </div>
                ) : (
                    <div 
                        className="flex items-center gap-2 group cursor-pointer bg-white/20 hover:bg-white/30 px-4 py-1.5 rounded-full backdrop-blur-sm transition-colors shadow-sm"
                        onClick={() => setIsEditingName(true)}
                    >
                        <span className="font-bold text-lg md:text-xl tracking-wide">{name}</span>
                        <Pencil className="w-3.5 h-3.5 md:w-4 md:h-4 opacity-50 group-hover:opacity-100 transition-opacity" />
                    </div>
                )}
                </div>

                {/* Main Content Area (Buttons, Score, Average) */}
                <div className="flex flex-col items-center justify-center w-full max-w-xs md:max-w-sm px-2 md:px-8 flex-1 min-h-0">
                    {/* Top buttons */}
                    <div className="flex gap-2 md:gap-4 mb-3 md:mb-6 w-full justify-center">
                    {[2, 3, 5].map((num) => (
                        <motion.button
                            key={`plus-${num}`}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => onScoreChange(num)}
                            className={cn(
                                "flex-1 py-2 md:py-4 text-lg md:text-2xl font-bold rounded-xl shadow-sm backdrop-blur-sm transition-colors",
                                currentTheme.btnPlus
                            )}
                        >
                            +{num}
                        </motion.button>
                    ))}
                </div>

                {/* Main Score Display */}
                <motion.div 
                    whileTap={{ scale: 0.95 }}
                    onClick={() => onScoreChange(1)}
                    className="relative cursor-pointer select-none group w-36 h-36 sm:w-40 sm:h-40 md:w-56 md:h-56 my-2 md:my-4 flex items-center justify-center rounded-full shrink-0"
                >
                    <motion.span 
                        animate={{ scale: [0.85, 1], opacity: [0.6, 1] }}
                        transition={{ type: "spring", stiffness: 400, damping: 25 }}
                        className={cn(
                            "text-7xl sm:text-8xl md:text-[140px] font-black tracking-tighter leading-none pointer-events-none",
                            currentTheme.scoreText
                        )}
                        style={{ fontVariantNumeric: 'tabular-nums' }}
                    >
                        {value}
                    </motion.span>
                    <div className="absolute inset-0 rounded-full border-4 border-transparent group-hover:border-white/10 transition-colors duration-300 pointer-events-none" />
                </motion.div>

                {/* Average Display */}
                <div className="mt-2 md:mt-4 mb-3 md:mb-6">
                    <div className={cn(
                        "px-3 py-1 md:px-6 md:py-2 rounded-full font-semibold text-sm md:text-xl tracking-wide",
                        currentTheme.avg
                    )}>
                        AVG: <span className="font-mono">{avg.toFixed(2)}</span>
                    </div>
                </div>

                {/* Bottom buttons */}
                <div className="flex gap-2 md:gap-4 w-full justify-center">
                    {[-1, -2, -5].map((num) => (
                        <motion.button
                            key={`minus-${num}`}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => onScoreChange(num)}
                            className={cn(
                                "flex-1 py-2 md:py-3 text-base md:text-xl font-semibold rounded-lg md:rounded-xl shadow-sm backdrop-blur-sm transition-colors",
                                currentTheme.btnMinus
                            )}
                        >
                            {num}
                        </motion.button>
                    ))}
                    </div>
                </div>

                {/* Next Turn Button Area - Fixed height to avoid layout shift */}
                <div className="w-full flex justify-center items-center shrink-0 h-[60px] md:h-[72px]">
                    <AnimatePresence>
                        {isTurn && (
                            <motion.div
                                initial={{ y: 50, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                exit={{ y: 50, opacity: 0 }}
                                transition={{ type: "spring", stiffness: 200, damping: 25 }}
                            >
                                <button
                                    onClick={onNextTurn}
                                    className={cn(
                                        "group flex items-center gap-1 md:gap-2 px-5 py-3 md:px-8 md:py-4 rounded-full font-bold text-base md:text-2xl shadow-xl transition-all hover:scale-105 active:scale-95",
                                        currentTheme.btnTurn
                                    )}
                                >
                                    Qua lượt
                                    <ChevronRight className="w-5 h-5 md:w-6 md:h-6 transition-transform group-hover:translate-x-1" strokeWidth={3} />
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}