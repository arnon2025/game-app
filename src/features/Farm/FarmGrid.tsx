import React from 'react';
import { useGame } from '../../context/GameContext';
import { Plot } from './Plot';

export const FarmGrid: React.FC = () => {
    const { plots } = useGame();

    return (
        <div className="farm-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(5, 1fr)',
            gap: '10px',
            padding: '20px',
            background: 'rgba(255, 255, 255, 0.05)',
            borderRadius: '20px',
            backdropFilter: 'blur(10px)',
            boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37)'
        }}>
            {plots.map(plot => (
                <Plot key={plot.id} plot={plot} />
            ))}
        </div>
    );
};
