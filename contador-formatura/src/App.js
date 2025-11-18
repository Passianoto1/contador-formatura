import React from 'react';
import './App.css';
import Countdown from './components/Countdown';

function App() {
  const graduationDate = '2025-12-20T00:00:00Z'; // Defina a data da sua formatura

  return (
    <div className="App">
      <header className="App-header">
        <h1>Gustavo Alexandre Passianoto - Turma de 2025</h1>
        <h2>Contagem Regressiva para a Formatura</h2>

        <Countdown targetDate={graduationDate} />

        <p>Depois da formatura, pretendo viajar com meus amigos e aproveitar as férias!</p>

        <img src="https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/33ecae12-791b-46d0-bce8-b418e59fa2cb/d2we9ro-65002372-dbec-4821-9279-40f5bbd8d1a1.jpg/v1/fill/w_600,h_761,q_75,strp/matrix_pooh_by_blackxxraine_d2we9ro-fullview.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9NzYxIiwicGF0aCI6Ii9mLzMzZWNhZTEyLTc5MWItNDZkMC1iY2U4LWI0MThlNTlmYTJjYi9kMndlOXJvLTY1MDAyMzcyLWRiZWMtNDgyMS05Mjc5LTQwZjViYmQ4ZDFhMS5qcGciLCJ3aWR0aCI6Ijw9NjAwIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmltYWdlLm9wZXJhdGlvbnMiXX0.1YaEp6P3IiIfFxNKULEpK18YerzeeVJP-sMvoNg6ZdI" alt="Formatura" className="image" />
      </header>
    </div>
  );
}

export default App;
