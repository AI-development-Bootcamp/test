import React from 'react';
import { api } from '../services/api';
import { useApi } from '../hooks/useApi';

const Header = () => {
  const { data: user, loading } = useApi(api.getMe);

  return (
    <header className="header">
      <div className="header-left">
        <h1>📊 Team Dashboard</h1>
      </div>
      <div className="header-right">
        {!loading && user && (
          <div className="flex items-center gap-3">
            <span className="font-medium">{user.name}</span>
            <div className="avatar">{user.avatar}</div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
