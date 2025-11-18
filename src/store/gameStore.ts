import { create } from 'zustand';
import { GameState, Nation, GameEvent } from '../types';
import { initialGameState } from '../data/initialData';

interface GameStore extends GameState {
  // Actions
  togglePause: () => void;
  setGameSpeed: (speed: number) => void;
  advanceTime: (days: number) => void;

  // Nation actions
  updateNation: (nationId: string, updates: Partial<Nation>) => void;

  // Political actions
  holdElection: (nationId: string) => void;
  attemptCoup: (nationId: string, instigatorPartyId: string) => void;
  updatePartyPopularity: (nationId: string, partyId: string, change: number) => void;

  // Economic actions
  adjustTariff: (nationId: string, targetNation: string, tariffRate: number) => void;
  manipulateCurrency: (nationId: string, adjustment: number) => void;

  // Events
  addEvent: (event: GameEvent) => void;

  // Simulation
  simulateDay: () => void;

  // Save/Load
  saveGame: () => void;
  loadGame: (state: GameState) => void;
  resetGame: () => void;
}

export const useGameStore = create<GameStore>((set, get) => ({
  ...initialGameState,

  togglePause: () => set((state) => ({ isPaused: !state.isPaused })),

  setGameSpeed: (speed: number) => set({ gameSpeed: speed }),

  advanceTime: (days: number) => {
    set((state) => ({
      currentDate: new Date(state.currentDate.getTime() + days * 24 * 60 * 60 * 1000),
    }));
  },

  updateNation: (nationId: string, updates: Partial<Nation>) => {
    set((state) => ({
      nations: {
        ...state.nations,
        [nationId]: {
          ...state.nations[nationId],
          ...updates,
        },
      },
    }));
  },

  holdElection: (nationId: string) => {
    const state = get();
    const nation = state.nations[nationId];

    // Simulate election results based on party popularity and public opinion
    const results: Record<string, number> = {};
    let totalVotes = 0;

    nation.parties.forEach((party) => {
      // Add randomness and public opinion influence
      const opinionBonus = nation.publicOpinion.governmentApproval > 50 && party.inPower ? 5 : 0;
      const corruptionPenalty = party.corruptionLevel > 50 ? -party.corruptionLevel / 10 : 0;
      const votePct = Math.max(0, party.popularity + opinionBonus + corruptionPenalty + (Math.random() - 0.5) * 10);

      results[party.id] = votePct;
      totalVotes += votePct;
    });

    // Normalize to 100%
    Object.keys(results).forEach((partyId) => {
      results[partyId] = (results[partyId] / totalVotes) * 100;
    });

    // Determine winner
    const winner = Object.entries(results).reduce((a, b) => (a[1] > b[1] ? a : b))[0];

    // Update nation
    const updatedParties = nation.parties.map((party) => ({
      ...party,
      popularity: results[party.id],
      inPower: party.id === winner,
    }));

    const winnerParty = updatedParties.find((p) => p.id === winner);

    set((state) => ({
      nations: {
        ...state.nations,
        [nationId]: {
          ...state.nations[nationId],
          parties: updatedParties,
          rulingParty: winner,
          nextElectionDate: new Date(state.currentDate.getTime() + (1460 * 24 * 60 * 60 * 1000)), // 4 years
          publicOpinion: {
            ...state.nations[nationId].publicOpinion,
            governmentApproval: 55 + (Math.random() - 0.5) * 20,
          },
        },
      },
    }));

    // Add event
    const event: GameEvent = {
      id: `election-${nationId}-${Date.now()}`,
      nationId,
      type: 'election',
      title: `${nation.name} Election Results`,
      description: `${winnerParty?.name} wins with ${results[winner].toFixed(1)}% of votes`,
      timestamp: state.currentDate,
      severity: 'high',
      effects: {},
    };

    get().addEvent(event);
  },

  attemptCoup: (nationId: string, instigatorPartyId: string) => {
    const state = get();
    const nation = state.nations[nationId];

    // Calculate coup success probability
    const baseProbability = nation.coupRisk / 100;
    const stabilityPenalty = (100 - nation.stability) / 100;
    const unrestBonus = nation.unrestLevel / 100;

    const successProbability = Math.min(0.8, baseProbability + stabilityPenalty * 0.3 + unrestBonus * 0.2);
    const success = Math.random() < successProbability;

    if (success) {
      const instigatorParty = nation.parties.find((p) => p.id === instigatorPartyId);

      // Successful coup
      const updatedParties = nation.parties.map((party) => ({
        ...party,
        inPower: party.id === instigatorPartyId,
        popularity: party.id === instigatorPartyId ? party.popularity + 20 : party.popularity * 0.7,
      }));

      set((state) => ({
        nations: {
          ...state.nations,
          [nationId]: {
            ...state.nations[nationId],
            governmentType: 'military-junta',
            rulingParty: instigatorPartyId,
            parties: updatedParties,
            stability: Math.max(20, nation.stability - 40),
            freedomIndex: Math.max(10, nation.freedomIndex - 35),
            democraticIndex: Math.max(5, nation.democraticIndex - 50),
            coupRisk: 5,
            unrestLevel: nation.unrestLevel + 25,
          },
        },
      }));

      const event: GameEvent = {
        id: `coup-${nationId}-${Date.now()}`,
        nationId,
        type: 'coup',
        title: `Coup d'État in ${nation.name}`,
        description: `${instigatorParty?.name} successfully overthrows the government`,
        timestamp: state.currentDate,
        severity: 'critical',
        effects: {
          stability: -40,
        },
      };

      get().addEvent(event);
    } else {
      // Failed coup
      set((state) => ({
        nations: {
          ...state.nations,
          [nationId]: {
            ...state.nations[nationId],
            stability: Math.min(100, nation.stability + 10),
            coupRisk: Math.max(5, nation.coupRisk - 20),
          },
        },
      }));

      const event: GameEvent = {
        id: `coup-failed-${nationId}-${Date.now()}`,
        nationId,
        type: 'coup',
        title: `Failed Coup in ${nation.name}`,
        description: `Coup attempt by ${nation.parties.find((p) => p.id === instigatorPartyId)?.name} was thwarted`,
        timestamp: state.currentDate,
        severity: 'high',
        effects: {
          stability: 10,
        },
      };

      get().addEvent(event);
    }
  },

  updatePartyPopularity: (nationId: string, partyId: string, change: number) => {
    set((state) => ({
      nations: {
        ...state.nations,
        [nationId]: {
          ...state.nations[nationId],
          parties: state.nations[nationId].parties.map((party) =>
            party.id === partyId
              ? { ...party, popularity: Math.max(0, Math.min(100, party.popularity + change)) }
              : party
          ),
        },
      },
    }));
  },

  adjustTariff: (nationId: string, targetNation: string, tariffRate: number) => {
    set((state) => ({
      nations: {
        ...state.nations,
        [nationId]: {
          ...state.nations[nationId],
          tariffs: {
            ...state.nations[nationId].tariffs,
            [targetNation]: Math.max(0, Math.min(100, tariffRate)),
          },
        },
      },
    }));

    const event: GameEvent = {
      id: `tariff-${nationId}-${Date.now()}`,
      nationId,
      type: 'trade',
      title: 'Tariff Adjustment',
      description: `${get().nations[nationId].name} sets ${tariffRate}% tariff on ${get().nations[targetNation].name}`,
      timestamp: get().currentDate,
      severity: tariffRate > 25 ? 'high' : 'medium',
      effects: {},
    };

    get().addEvent(event);
  },

  manipulateCurrency: (nationId: string, adjustment: number) => {
    set((state) => ({
      nations: {
        ...state.nations,
        [nationId]: {
          ...state.nations[nationId],
          exchangeRate: Math.max(0.1, state.nations[nationId].exchangeRate * (1 + adjustment)),
        },
      },
    }));
  },

  addEvent: (event: GameEvent) => {
    set((state) => ({
      globalEvents: [event, ...state.globalEvents].slice(0, 100), // Keep last 100 events
      nations: {
        ...state.nations,
        [event.nationId]: {
          ...state.nations[event.nationId],
          recentEvents: [event, ...state.nations[event.nationId].recentEvents].slice(0, 10),
        },
      },
    }));
  },

  simulateDay: () => {
    const state = get();

    if (state.isPaused) return;

    // Advance time
    get().advanceTime(1);

    // Simulate each nation
    Object.values(state.nations).forEach((nation) => {
      // Economic changes
      const gdpGrowth = (Math.random() - 0.48) * 0.002; // Small daily GDP fluctuation
      const inflationChange = (Math.random() - 0.5) * 0.01;
      const unemploymentChange = (Math.random() - 0.5) * 0.02;

      // Political changes
      const stabilityChange = nation.unrestLevel > 50 ? -0.1 : 0.05;
      const corruptionChange = nation.corruption > 70 ? 0.02 : -0.01;

      // Public opinion changes
      const economicSatChange = nation.unemployment < 5 && nation.inflation < 3 ? 0.1 : -0.05;
      const politicalSatChange = nation.stability > 70 ? 0.05 : -0.1;

      get().updateNation(nation.id, {
        gdp: nation.gdp * (1 + gdpGrowth),
        inflation: Math.max(0, nation.inflation + inflationChange),
        unemployment: Math.max(0, Math.min(20, nation.unemployment + unemploymentChange)),
        stability: Math.max(0, Math.min(100, nation.stability + stabilityChange)),
        corruption: Math.max(0, Math.min(100, nation.corruption + corruptionChange)),
        publicOpinion: {
          ...nation.publicOpinion,
          economicSatisfaction: Math.max(0, Math.min(100, nation.publicOpinion.economicSatisfaction + economicSatChange)),
          politicalSatisfaction: Math.max(0, Math.min(100, nation.publicOpinion.politicalSatisfaction + politicalSatChange)),
        },
        coupRisk: Math.max(0, Math.min(100, nation.stability < 40 ? nation.coupRisk + 0.1 : nation.coupRisk - 0.05)),
        unrestLevel: Math.max(0, Math.min(100, nation.publicOpinion.governmentApproval < 30 ? nation.unrestLevel + 0.2 : nation.unrestLevel - 0.1)),
      });

      // Check for elections
      if (nation.nextElectionDate && new Date(state.currentDate) >= new Date(nation.nextElectionDate)) {
        get().holdElection(nation.id);
      }

      // Random events
      if (Math.random() < 0.01) { // 1% chance per day
        const eventTypes = ['protest', 'scandal', 'economic'];
        const type = eventTypes[Math.floor(Math.random() * eventTypes.length)] as any;

        const event: GameEvent = {
          id: `random-${nation.id}-${Date.now()}`,
          nationId: nation.id,
          type,
          title: type === 'protest' ? 'Mass Protests' : type === 'scandal' ? 'Political Scandal' : 'Economic Crisis',
          description: type === 'protest'
            ? 'Thousands take to the streets demanding change'
            : type === 'scandal'
            ? 'Corruption allegations rock the government'
            : 'Economic indicators show concerning trends',
          timestamp: state.currentDate,
          severity: 'medium',
          effects: {
            stability: type === 'protest' ? -5 : type === 'scandal' ? -8 : -3,
            publicOpinion: {
              governmentApproval: type === 'scandal' ? -10 : -5,
            },
          },
        };

        get().addEvent(event);

        // Apply effects
        get().updateNation(nation.id, {
          stability: Math.max(0, nation.stability + (event.effects.stability || 0)),
          publicOpinion: {
            ...nation.publicOpinion,
            governmentApproval: Math.max(0, nation.publicOpinion.governmentApproval + (event.effects.publicOpinion?.governmentApproval || 0)),
          },
        });
      }
    });
  },

  saveGame: () => {
    const state = get();
    const saveData = {
      currentDate: state.currentDate,
      gameSpeed: state.gameSpeed,
      isPaused: state.isPaused,
      nations: state.nations,
      tradeGoods: state.tradeGoods,
      tradeRoutes: state.tradeRoutes,
      globalEvents: state.globalEvents,
      worldBank: state.worldBank,
    };

    localStorage.setItem('nation-state-sim-save', JSON.stringify(saveData));
  },

  loadGame: (state: GameState) => {
    set(state);
  },

  resetGame: () => {
    set(initialGameState);
    localStorage.removeItem('nation-state-sim-save');
  },
}));
