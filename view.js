import React, { useEffect } from 'react';
import useStore from './store';
import { Line } from 'react-chartjs-2';

function GameDashboard() {
  const { coins, generateTickets, upgrades } = useStore();
  
  useEffect(() => {
    const interval = setInterval(() => generateTickets(1), 10000); // Passive generation every 10 seconds
    return () => clearInterval(interval);
  }, []);

  const data = { // Sample chart data
    labels: ['1 min', '2 min'],
    datasets: [{ label: 'Coins Over Time', data: [coins, coins + 10] }],
  };

  return (
    <div>
      <h1>Transport Tycoon: Coins {coins}</h1>
      <button onClick={() => generateTickets(1)}>Generate Tickets!</button>
      <button onClick={upgradeFleet}>Upgrade Fleet (Cost: 10 coins)</button>
      <Line data={data} />
    </div>
  );
}