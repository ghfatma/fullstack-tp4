// Exercice 1 : useEffect - Composant Time
// Objectif : Afficher l'heure actuelle et la mettre à jour chaque seconde

import React, { useState, useEffect } from 'react';

function Time() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    // Mettre à jour l'heure toutes les secondes
    const timerId = setInterval(() => setTime(new Date()), 1000);

    // Nettoyage du timer à la désinstallation du composant
    return () => clearInterval(timerId);
  }, []);

  return <p>Heure actuelle : {time.toLocaleTimeString()}</p>;
}

export default Time;
