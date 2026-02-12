import React from 'react';
import { Theme, presetGpnDefault } from '@consta/uikit/Theme';

import './index.css';
import { Dashboard } from './components/dashboard';

function App() {
  return (
    <Theme preset={presetGpnDefault}>
      <div className="App">
        <Dashboard />
      </div>
    </Theme>
  );
}

export default App;
