useEffect(() => {
  localStorage.setItem('gameState', JSON.stringify(useStore.getState()));
}, [coins, upgrades]);