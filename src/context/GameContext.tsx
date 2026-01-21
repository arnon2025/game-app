import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { GameState, PlotData, Tool, CropType } from '../types/game';
import { CROPS } from '../constants/crops';

const INITIAL_PLOTS: PlotData[] = Array.from({ length: 25 }, (_, i) => ({
    id: i,
    state: 'empty',
    cropType: null,
    plantedAt: null,
}));

interface GameContextType extends GameState {
    selectTool: (tool: Tool | null) => void;
    interactWithPlot: (plotId: number) => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider = ({ children }: { children: ReactNode }) => {
    const [money, setMoney] = useState(100);
    const [plots, setPlots] = useState<PlotData[]>(INITIAL_PLOTS);
    const [selectedTool, setSelectTool] = useState<Tool | null>(null);

    // Game Loop for checking growth
    useEffect(() => {
        const interval = setInterval(() => {
            setPlots(currentPlots =>
                currentPlots.map(plot => {
                    if (plot.state === 'planted' && plot.cropType && plot.plantedAt) {
                        const crop = CROPS[plot.cropType];
                        if (Date.now() - plot.plantedAt >= crop.growthTime) {
                            return { ...plot, state: 'ready' };
                        }
                    }
                    return plot;
                })
            );
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    const interactWithPlot = (plotId: number) => {
        setPlots(currentPlots => {
            const plot = currentPlots.find(p => p.id === plotId);
            if (!plot) return currentPlots;

            // Harvesting
            if (selectedTool === 'scythe') {
                if (plot.state === 'ready' && plot.cropType) {
                    const crop = CROPS[plot.cropType];
                    setMoney(m => m + crop.sellPrice);
                    return currentPlots.map(p =>
                        p.id === plotId ? { ...p, state: 'empty', cropType: null, plantedAt: null } : p
                    );
                }
            }

            // Planting
            if (selectedTool && selectedTool !== 'scythe' && selectedTool !== 'water_can') {
                // It's a seed
                const cropType = selectedTool as CropType;
                const crop = CROPS[cropType];

                if (plot.state === 'empty') {
                    if (money >= crop.cost) {
                        setMoney(m => m - crop.cost);
                        return currentPlots.map(p =>
                            p.id === plotId ? { ...p, state: 'planted', cropType, plantedAt: Date.now() } : p
                        );
                    } else {
                        console.log("Not enough money!"); // Could add toast here
                    }
                }
            }

            return currentPlots;
        });
    };

    return (
        <GameContext.Provider value={{ money, plots, selectedTool, selectTool: setSelectTool, interactWithPlot }}>
            {children}
        </GameContext.Provider>
    );
};

export const useGame = () => {
    const context = useContext(GameContext);
    if (!context) throw new Error('useGame must be used within a GameProvider');
    return context;
};
