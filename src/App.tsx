import { useEffect } from 'react';
import { Router } from './app/Router';
import { useStore } from './store/store';

function App() {
  const { loadFromStorage } = useStore();

  useEffect(() => {
    loadFromStorage();
  }, [loadFromStorage]);

  return <Router />;
}

export default App;
