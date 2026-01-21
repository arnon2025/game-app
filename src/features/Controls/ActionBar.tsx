import React from 'react';
import { useGame } from '../../context/GameContext';
import { CROPS } from '../../constants/crops';

export const ActionBar: React.FC = () => {
    const { selectTool, selectedTool, money } = useGame();

    const getButtonStyle = (toolName: string) => ({
        padding: '10px 20px',
        margin: '0 10px',
        borderRadius: '12px',
        border: 'none',
        cursor: 'pointer',
        background: selectedTool === toolName ? '#ffffff' : 'rgba(255, 255, 255, 0.1)',
        color: selectedTool === toolName ? '#000' : '#fff',
        fontWeight: 'bold',
        transition: 'all 0.2s',
        transform: selectedTool === toolName ? 'translateY(-2px)' : 'none',
        boxShadow: selectedTool === toolName ? '0 5px 15px rgba(255,255,255,0.3)' : 'none'
    });

    return (
        <div className="action-bar" style={{
            display: 'flex',
            justifyContent: 'center',
            padding: '20px',
            background: '#1a1a1a',
            position: 'fixed',
            bottom: '20px',
            left: '50%',
            transform: 'translateX(-50%)',
            borderRadius: '24px',
            border: '1px solid rgba(255,255,255,0.1)'
        }}>
            <button
                style={getButtonStyle('scythe')}
                onClick={() => selectTool('scythe')}
            >
                Scythe 🌾
            </button>

            {Object.values(CROPS).map(crop => (
                <button
                    key={crop.type}
                    style={{
                        ...getButtonStyle(crop.type),
                        opacity: money >= crop.cost ? 1 : 0.5
                    }}
                    onClick={() => selectTool(crop.type)}
                    disabled={money < crop.cost}
                >
                    {crop.icon} {crop.name} (${crop.cost})
                </button>
            ))}
        </div>
    );
};
