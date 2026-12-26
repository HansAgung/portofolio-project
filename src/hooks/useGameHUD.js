import { useContext } from 'react';
import { GameHudContext } from '../context/gameHudContext';

export const useGameHUD = () => {
  const ctx = useContext(GameHudContext);
  if (!ctx) {
    throw new Error('useGameHUD must be used within a GamificationProvider');
  }
  return ctx;
};
