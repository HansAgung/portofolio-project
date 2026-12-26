import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { GameHudContext } from './gameHudContext';
import { EXPLORATION_AREAS, ACTION_BADGES } from '../data/hudData';

const THEME_STORAGE_KEY = 'hans_theme';
const PROGRESS_STORAGE_KEY = 'hans_hud_progress_v1';

const normalizeRoute = (pathname) => {
  if (pathname.startsWith('/IlmuDaging')) return '/IlmuDaging';
  return pathname;
};

const readInitialProgress = () => {
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return { visitedRoutes: ['/'], unlockedActions: ['first_contact'] };
    const parsed = JSON.parse(raw);
    return {
      visitedRoutes: Array.isArray(parsed.visitedRoutes) ? parsed.visitedRoutes : ['/'],
      unlockedActions: Array.isArray(parsed.unlockedActions) ? parsed.unlockedActions : ['first_contact'],
    };
  } catch {
    return { visitedRoutes: ['/'], unlockedActions: ['first_contact'] };
  }
};

export const GamificationProvider = ({ children }) => {
  const location = useLocation();

  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      return saved === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [progress, setProgress] = useState(readInitialProgress);
  const [isHudOpen, setIsHudOpen] = useState(false);

  // Sinkronkan kelas tema ke <html> dan simpan ke localStorage
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.add('light');
      root.classList.remove('dark');
    } else {
      root.classList.add('dark');
      root.classList.remove('light');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Abaikan jika storage diblokir
    }
  }, [theme]);

  // Catat setiap kunjungan rute baru melalui callback asinkron
  useEffect(() => {
    const routeKey = normalizeRoute(location.pathname);
    const knownArea = EXPLORATION_AREAS.some((area) => area.path === routeKey);
    if (!knownArea) return;

    const timer = setTimeout(() => {
      setProgress((prev) => {
        const hasRoute = prev.visitedRoutes.includes(routeKey);
        const nextRoutes = hasRoute ? prev.visitedRoutes : [...prev.visitedRoutes, routeKey];
        const nextActions = new Set(prev.unlockedActions);

        if (routeKey === '/') nextActions.add('first_contact');
        if (nextRoutes.length >= EXPLORATION_AREAS.length) nextActions.add('full_explorer');

        const actionChanged = nextActions.size !== prev.unlockedActions.length;
        if (hasRoute && !actionChanged) return prev;

        const updated = {
          visitedRoutes: nextRoutes,
          unlockedActions: Array.from(nextActions),
        };
        try {
          localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(updated));
        } catch {
          // Abaikan jika storage diblokir
        }
        return updated;
      });
    }, 0);

    return () => clearTimeout(timer);
  }, [location.pathname]);

  const awardAction = useCallback((actionId) => {
    setProgress((prev) => {
      if (prev.unlockedActions.includes(actionId)) return prev;
      const updated = {
        ...prev,
        unlockedActions: [...prev.unlockedActions, actionId],
      };
      try {
        localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Abaikan jika storage diblokir
      }
      return updated;
    });
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
    awardAction('theme_shifter');
  }, [awardAction]);

  const resetProgress = useCallback(() => {
    const initial = { visitedRoutes: ['/'], unlockedActions: ['first_contact'] };
    setProgress(initial);
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(initial));
    } catch {
      // Abaikan jika storage diblokir
    }
  }, []);

  const stats = useMemo(() => {
    const routeXp = EXPLORATION_AREAS.reduce(
      (sum, area) => (progress.visitedRoutes.includes(area.path) ? sum + area.xp : sum),
      0
    );
    const badgeXp = ACTION_BADGES.reduce(
      (sum, badge) => (progress.unlockedActions.includes(badge.id) ? sum + badge.xp : sum),
      0
    );
    const maxXp =
      EXPLORATION_AREAS.reduce((sum, a) => sum + a.xp, 0) +
      ACTION_BADGES.reduce((sum, b) => sum + b.xp, 0);

    const xp = routeXp + badgeXp;
    const explorationPercent = Math.round(
      (progress.visitedRoutes.length / EXPLORATION_AREAS.length) * 100
    );

    let level = 1;
    let levelTitle = 'Explorer';
    if (xp >= 550) {
      level = 4;
      levelTitle = 'Legend';
    } else if (xp >= 350) {
      level = 3;
      levelTitle = 'Architect';
    } else if (xp >= 180) {
      level = 2;
      levelTitle = 'Scout';
    }

    return {
      xp,
      maxXp,
      level,
      levelTitle,
      explorationPercent,
      visitedCount: progress.visitedRoutes.length,
      totalAreas: EXPLORATION_AREAS.length,
    };
  }, [progress]);

  const value = useMemo(
    () => ({
      theme,
      toggleTheme,
      visitedRoutes: progress.visitedRoutes,
      unlockedActions: progress.unlockedActions,
      awardAction,
      resetProgress,
      isHudOpen,
      setIsHudOpen,
      areas: EXPLORATION_AREAS,
      badges: ACTION_BADGES,
      stats,
    }),
    [theme, toggleTheme, progress, awardAction, resetProgress, isHudOpen, stats]
  );

  return <GameHudContext.Provider value={value}>{children}</GameHudContext.Provider>;
};
