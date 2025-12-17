import { useState } from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import './App.css';

function App() {
  const [editMode, setEditMode] = useState(false);

  return (
    <ThemeProvider>
      <div className="app">
        <Header editMode={editMode} setEditMode={setEditMode} />
        <main className="main">
          <Dashboard editMode={editMode} />
        </main>
      </div>
    </ThemeProvider>
  );
}

export default App;
