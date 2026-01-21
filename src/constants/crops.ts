import type { Crop } from '../types/game';

export const CROPS: Record<string, Crop> = {
    carrot: {
        type: 'carrot',
        name: 'Carrot',
        growthTime: 120000, // 2 minutes
        sellPrice: 15,
        cost: 5,
        color: '#e67eff',
        icon: '🥕',
    },
    corn: {
        type: 'corn',
        name: 'Corn',
        growthTime: 5000,
        sellPrice: 25,
        cost: 10,
        color: '#ffe600',
        icon: '🌽',
    },
    pumpkin: {
        type: 'pumpkin',
        name: 'Pumpkin',
        growthTime: 8000,
        sellPrice: 50,
        cost: 20,
        color: '#ff9100',
        icon: '🎃',
    }
};
