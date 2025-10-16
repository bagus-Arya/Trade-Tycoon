import { create } from 'zustand';

const useStore = create((set) => ({
  coins: 0,
  tickets: 0,
  upgrades: { fleetLevel: 1, multiplier: 1 },
  generateTickets: (amount) => set((state) => ({ coins: state.coins + amount * state.upgrades.multiplier })),
  upgradeFleet: () => set((state) => ({ upgrades: { ...state.upgrades, fleetLevel: state.upgrades.fleetLevel + 1, multiplier: state.upgrades.multiplier + 0.5 } })),
}));