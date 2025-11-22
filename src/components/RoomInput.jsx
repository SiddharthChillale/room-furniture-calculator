import { useState } from 'react';
import './RoomInput.css';

const PRESET_ROOMS = [
    { name: 'Small Living Room', length: 12, width: 10, height: 8 },
    { name: 'Medium Living Room', length: 16, width: 14, height: 9 },
    { name: 'Large Living Room', length: 22, width: 18, height: 10 },
];

function RoomInput({ onDimensionsChange }) {
    const [unit, setUnit] = useState('feet');
    const [dimensions, setDimensions] = useState({
        length: 16,
        width: 14,
        height: 9
    });

    const handleInputChange = (field, value) => {
        const numValue = parseFloat(value) || 0;
        const newDimensions = { ...dimensions, [field]: numValue };
        setDimensions(newDimensions);
        onDimensionsChange(newDimensions);
    };

    const handlePresetSelect = (preset) => {
        setDimensions({
            length: preset.length,
            width: preset.width,
            height: preset.height
        });
        onDimensionsChange({
            length: preset.length,
            width: preset.width,
            height: preset.height
        });
    };

    const toggleUnit = () => {
        const newUnit = unit === 'feet' ? 'meters' : 'feet';
        setUnit(newUnit);

        if (newUnit === 'meters') {
            // Convert to meters
            const converted = {
                length: Math.round(dimensions.length * 0.3048 * 10) / 10,
                width: Math.round(dimensions.width * 0.3048 * 10) / 10,
                height: Math.round(dimensions.height * 0.3048 * 10) / 10
            };
            setDimensions(converted);
        } else {
            // Convert to feet
            const converted = {
                length: Math.round(dimensions.length / 0.3048 * 10) / 10,
                width: Math.round(dimensions.width / 0.3048 * 10) / 10,
                height: Math.round(dimensions.height / 0.3048 * 10) / 10
            };
            setDimensions(converted);
        }
    };

    return (
        <div className="room-input">
            <div className="input-header">
                <h2>Room Dimensions</h2>
                <button className="unit-toggle" onClick={toggleUnit}>
                    {unit === 'feet' ? '📏 ft' : '📐 m'}
                </button>
            </div>

            <div className="presets">
                {PRESET_ROOMS.map((preset) => (
                    <button
                        key={preset.name}
                        className="preset-btn"
                        onClick={() => handlePresetSelect(preset)}
                    >
                        {preset.name}
                    </button>
                ))}
            </div>

            <div className="input-grid">
                <div className="input-group">
                    <label htmlFor="length">
                        <span className="label-icon">📐</span>
                        Length
                    </label>
                    <input
                        id="length"
                        type="number"
                        min="1"
                        step="0.1"
                        value={dimensions.length}
                        onChange={(e) => handleInputChange('length', e.target.value)}
                    />
                    <span className="unit-label">{unit}</span>
                </div>

                <div className="input-group">
                    <label htmlFor="width">
                        <span className="label-icon">↔️</span>
                        Width
                    </label>
                    <input
                        id="width"
                        type="number"
                        min="1"
                        step="0.1"
                        value={dimensions.width}
                        onChange={(e) => handleInputChange('width', e.target.value)}
                    />
                    <span className="unit-label">{unit}</span>
                </div>

                <div className="input-group">
                    <label htmlFor="height">
                        <span className="label-icon">⬆️</span>
                        Height
                    </label>
                    <input
                        id="height"
                        type="number"
                        min="1"
                        step="0.1"
                        value={dimensions.height}
                        onChange={(e) => handleInputChange('height', e.target.value)}
                    />
                    <span className="unit-label">{unit}</span>
                </div>
            </div>
        </div>
    );
}

export default RoomInput;
