export const GAME_CONFIG = {
  Mega: {
    type: 'Mega' as const,
    totalNumbers: 60,
    maxSelections: 10,
    selectedColor: '#2e7d32',
  },
  Mega15: {
    type: 'Mega15' as const,
    totalNumbers: 60,
    maxSelections: 15,
    selectedColor: '#15803d',
  },
  Quina: {
    type: 'Quina' as const,
    totalNumbers: 80,
    maxSelections: 10,
    selectedColor: '#1565c0',
  },
} as const;

