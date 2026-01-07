import React from 'react';
import Card from './Card';
import { api } from '../services/api';
import { useApi } from '../hooks/useApi';

const Dashboard = () => {
  // Get current user - EXAMPLE
  const { data: user, loading: userLoading } = useApi(api.getMe);

  return (
    <div className="dashboard">

      {/* === WELCOME MESSAGE (uses /api/me) === */}
      <div className="welcome-section">
        <h1>
          {userLoading
            ? 'Loading...'
            : `Welcome, ${user?.name || 'Guest'}! 👋`
          }
        </h1>
        <p className="subtitle">Here's what's happening with your team today.</p>
      </div>

      {/* === STATS ROW === */}
      <div className="stats-row">

        {/* ═══════════════════════════════════════════════════════════════

            🚀 ADD YOUR STAT CARD HERE

            This section is for small stat cards like:
            - Task counters
            - Team online count
            - Notification badge
            - Sprint progress

            Use the <Card> component with className="stat-card"

        ═══════════════════════════════════════════════════════════════ */}

      </div>

      {/* === MAIN CONTENT GRID === */}
      <div className="main-grid">

        {/* ═══════════════════════════════════════════════════════════════

            🚀 ADD YOUR FEATURE CARD HERE

            This section is for larger feature cards like:
            - Activity feed
            - Task list
            - Calendar preview
            - Weather widget
            - Performance chart

            Use the <Card> component with className="feature-card"

        ═══════════════════════════════════════════════════════════════ */}

      </div>

      {/* === FOOTER === */}
      <div className="dashboard-footer">
        <p>Last updated: {new Date().toLocaleTimeString('he-IL')}</p>
      </div>

    </div>
  );
};

export default Dashboard;
