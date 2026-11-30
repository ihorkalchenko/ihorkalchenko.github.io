import React, { useEffect, useState } from 'react';

type ViewMode = 'cards' | 'list';
const STORAGE_KEY = 'projects_view_mode';

interface ViewSwitcherProps {
  targetId?: string;
  defaultMode?: ViewMode;
}

export const ViewSwitcher: React.FC<ViewSwitcherProps> = ({
  targetId = 'work-section',
  defaultMode = 'cards',
}) => {
  const [viewMode, setViewMode] = useState<ViewMode>(defaultMode);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY) as ViewMode | null;
    const initialMode: ViewMode = saved === 'list' ? 'list' : 'cards';
    setViewMode(initialMode);

    const target = document.getElementById(targetId);
    if (target) {
      target.setAttribute('data-view', initialMode);
    }
  }, [targetId]);

  const handleSelect = (mode: ViewMode) => {
    setViewMode(mode);
    const target = document.getElementById(targetId);
    if (target) {
      target.setAttribute('data-view', mode);
    }
    localStorage.setItem(STORAGE_KEY, mode);
  };

  return (
    <div className="view-controls">
      <div className="view-switcher" role="group" aria-label="Project view mode">
        <button
          type="button"
          className={`view-btn ${viewMode === 'cards' ? 'is-active' : ''}`}
          onClick={() => handleSelect('cards')}
          aria-label="Cards view"
          aria-pressed={viewMode === 'cards'}
          title="Cards view"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="3" width="7" height="7" rx="1.5" />
            <rect x="14" y="3" width="7" height="7" rx="1.5" />
            <rect x="14" y="14" width="7" height="7" rx="1.5" />
            <rect x="3" y="14" width="7" height="7" rx="1.5" />
          </svg>
          <span className="view-btn-label">Cards</span>
        </button>

        <button
          type="button"
          className={`view-btn ${viewMode === 'list' ? 'is-active' : ''}`}
          onClick={() => handleSelect('list')}
          aria-label="List view"
          aria-pressed={viewMode === 'list'}
          title="List view"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="8" y1="6" x2="21" y2="6" />
            <line x1="8" y1="12" x2="21" y2="12" />
            <line x1="8" y1="18" x2="21" y2="18" />
            <line x1="3" y1="6" x2="3.01" y2="6" strokeWidth="3" />
            <line x1="3" y1="12" x2="3.01" y2="12" strokeWidth="3" />
            <line x1="3" y1="18" x2="3.01" y2="18" strokeWidth="3" />
          </svg>
          <span className="view-btn-label">List</span>
        </button>
      </div>
    </div>
  );
};
