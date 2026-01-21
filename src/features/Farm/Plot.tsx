import { type CSSProperties } from 'react';
import type { PlotData } from '../../types/game';
import { CROPS } from '../../constants/crops';
import { useGame } from '../../context/GameContext';

interface PlotProps {
    plot: PlotData;
}

export const Plot = ({ plot }: PlotProps) => {
    const { interactWithPlot } = useGame();

    const handleClick = () => {
        interactWithPlot(plot.id);
    };

    const getStyles = (): CSSProperties => {
        const baseStyle: CSSProperties = {
            transition: 'all 0.3s ease',
            cursor: 'pointer',
        };

        if (plot.state === 'empty') {
            return { ...baseStyle, backgroundColor: '#2d3436' }; // Dark soil
        }

        if (plot.cropType) {
            const crop = CROPS[plot.cropType];
            if (plot.state === 'ready') {
                return {
                    ...baseStyle,
                    backgroundColor: crop.color,
                    boxShadow: `0 0 15px ${crop.color}`,
                    transform: 'scale(1.05)'
                };
            }
            // Growing
            return {
                ...baseStyle,
                backgroundColor: '#2d3436',
                border: `3px solid ${crop.color}40`, // Dim border
                position: 'relative',
            };
        }

        return baseStyle;
    };

    return (
        <div
            className={`plot ${plot.state}`}
            onClick={handleClick}
            style={getStyles()}
        >
            {/* Visual indicator for growing vs ready */}
            {plot.state === 'planted' && plot.cropType && (
                <div style={{
                    width: '50%', height: '50%',
                    background: CROPS[plot.cropType].color,
                    borderRadius: '50%',
                    opacity: 0.5
                }} />
            )}
            {plot.state === 'ready' && plot.cropType && (
                <span style={{ fontSize: '40px', filter: 'drop-shadow(0 0 10px rgba(255,255,255,0.5))' }}>
                    {CROPS[plot.cropType].icon}
                </span>
            )}
            {plot.state === 'planted' && <span style={{ fontSize: '12px' }}>🌱</span>}
        </div>
    );
};
