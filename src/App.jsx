import { useState } from 'react';
import './App.css';
import Contato from './components/contato';
import Header from './components/header';
import Home from './components/home';
import Projetos from './components/projetos';
import Sobre from './components/sobre';

function App() {
  const [count, setCount] = useState(0)
  return (
    <div className="father">
      <Header />
      <Home />
      <Sobre />
      <Projetos />
      <Contato />
    </div>
  );
}

export default App
