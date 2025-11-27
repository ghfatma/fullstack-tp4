// TP4 - Découverte des Hooks essentiels
// Assemble les trois exercices pour test rapide

import React from 'react';
import Time from './ex1';
import Exercice2_ThemeContext from './ex2';
import UserList from './ex3';

function App() {
  return (
    <div style={{ fontFamily: 'Arial', padding: 20 }}>
      <h1>TP4 - React Hooks Essentiels</h1>

      <section style={{ marginBottom: 30 }}>
        <h2>🕒 Exercice 1 : useEffect (Time)</h2>
        <Time />
      </section>

      <section style={{ marginBottom: 30 }}>
        <h2>🎨 Exercice 2 : useContext (Thème)</h2>
        <Exercice2_ThemeContext />
      </section>

      <section>
        <h2>🌐 Exercice 3 : Appel API (UserList)</h2>
        <UserList />
      </section>
    </div>
  );
}

export default App;
