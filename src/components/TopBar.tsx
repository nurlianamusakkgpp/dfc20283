import React from 'react';
import { AppView } from '../types/game';
import { soundFX } from '../utils/sound';

interface TopBarProps {
  currentView: AppView;
  isLecturer: boolean;
  onNavigate: (view: AppView) => void;
  onStartNextMission: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  currentView,
  isLecturer,
  onNavigate,
  onStartNextMission,
}) => {
  const navItems: { id: AppView; label: string }[] = isLecturer
    ? [
        { id: 'hub', label: 'Activities' },
        { id: 'leaderboard', label: 'Leaderboard' },
        { id: 'lecturer', label: 'Lecturer' },
        { id: 'sql-sandbox', label: 'SQL Sandbox' },
        { id: 'guide', label: 'Field Guide' },
      ]
    : [
        { id: 'hub', label: 'Activities' },
        { id: 'leaderboard', label: 'Leaderboard' },
        { id: 'sql-sandbox', label: 'SQL Sandbox' },
        { id: 'blitz', label: 'Blitz Arena' },
        { id: 'guide', label: 'Field Guide' },
      ];

  const handleNav = (view: AppView) => {
    soundFX.playClick();
    onNavigate(view);
  };

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => handleNav('hub')}
          className="font-display text-xl font-bold tracking-tight text-slate-900 hover:text-blue-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 rounded"
        >
          Database Quest
        </button>

        <nav className="flex items-center gap-5 sm:gap-7 overflow-x-auto" aria-label="Primary navigation">
          {navItems.map((item) => {
            const isActive =
              currentView === item.id ||
              (item.id === 'hub' && currentView === 'activity');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 rounded ${
                  isActive
                    ? 'text-blue-600'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[19px] h-0.5 bg-blue-600"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="hidden sm:flex items-center shrink-0">
          <button
            type="button"
            onClick={() => {
              soundFX.playClick();
              onStartNextMission();
            }}
            className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Play Next Activity
          </button>
        </div>
      </div>
    </header>
  );
};
