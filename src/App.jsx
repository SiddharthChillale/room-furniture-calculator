import { useState, useEffect } from 'react';
import RoomInput from './components/RoomInput';
import ResultsDisplay from './components/ResultsDisplay';
import RoomVisualization from './components/RoomVisualization';
import { calculateAllRecommendations } from './utils/calculations';
import './App.css';

function App() {
  const [dimensions, setDimensions] = useState({
    length: 16,
    width: 14,
    height: 9
  });
  const [recommendations, setRecommendations] = useState(null);

  useEffect(() => {
    if (dimensions.length > 0 && dimensions.width > 0 && dimensions.height > 0) {
      const recs = calculateAllRecommendations(
        dimensions.length,
        dimensions.width,
        dimensions.height
      );
      setRecommendations(recs);
    }
  }, [dimensions]);

  // Initialize recommendations on mount
  useEffect(() => {
    const recs = calculateAllRecommendations(
      dimensions.length,
      dimensions.width,
      dimensions.height
    );
    setRecommendations(recs);
  }, []);

  const handleDimensionsChange = (newDimensions) => {
    setDimensions(newDimensions);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>🏠 Room Furniture Calculator</h1>
        <p className="app-subtitle">
          Get professional recommendations for your living space
        </p>
      </header>

      <main className="app-main">
        <div className="left-panel">
          <RoomInput onDimensionsChange={handleDimensionsChange} />
          <ResultsDisplay recommendations={recommendations} />
        </div>

        <div className="right-panel">
          <RoomVisualization
            dimensions={dimensions}
            recommendations={recommendations}
          />
        </div>
      </main>

      <footer className="app-footer">
        <p>
          💡 Based on interior design industry standards •
          Calculations use the 2/3 rule for sofas, optimal viewing distance for TVs,
          and proper floor border spacing for rugs
        </p>
      </footer>
    </div>
  );
}

export default App;
