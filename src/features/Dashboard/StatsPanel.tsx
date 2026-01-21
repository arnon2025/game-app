import React from 'react';
import { useGame } from '../../context/GameContext';

export const StatsPanel: React.FC = () => {
    const { money } = useGame();

    return (
        <div style={{
            position: 'absolute',
            top: '20px',
            left: '20px',
            padding: '15px 30px',
            background: 'linear-gradient(135deg, #FFD700 0%, #FDB931 100%)',
            borderRadius: '50px',
            boxShadow: '0 4px 15px rgba(253, 185, 49, 0.4)',
            color: '#333',
            fontWeight: '900',
            fontSize: '24px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
        }}>
            <span>💰</span>
            <span>${money}</span>
        </div>
    );
};
