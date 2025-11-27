// Exercice 2 : useContext - Thème clair/sombre
// Objectif : Créer un contexte pour gérer un thème global

import React, { useState, createContext, useContext } from 'react';

// 1️⃣ Création du contexte
const ThemeContext = createContext();

// 2️⃣ Provider qui gère le thème
function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () =>
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// 3️⃣ Composant qui consomme le contexte
function ThemeToggle() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  const style = {
    padding: '10px',
    background: theme === 'light' ? '#f2f2f2' : '#222',
    color: theme === 'light' ? '#000' : '#fff',
    borderRadius: '8px',
    textAlign: 'center',
  };

  return (
    <div style={style}>
      <p>Thème actuel : {theme}</p>
      <button onClick={toggleTheme}>Changer le thème</button>
    </div>
  );
}

// 4️⃣ Export du composant principal
function Exercice2_ThemeContext() {
  return (
    <ThemeProvider>
      <ThemeToggle />
    </ThemeProvider>
  );
}

export default Exercice2_ThemeContext;
