import './App.css'
import Counter from './components/Counter'

import UserContext from './context/UserContext';
import UserContextProvider from './context/UserContextProvider';
import { useContext } from 'react';

function AppContent() {
  const { user } = useContext(UserContext);

  return (
    <>
      <Counter />

      <h1>{user.username}</h1>
      <h2>{user.age}</h2>
    </>
  );
}

function App() {
  return (
    <UserContextProvider>
      <AppContent />
    </UserContextProvider>
  );
}

export default App;