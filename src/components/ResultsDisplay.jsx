import './ResultsDisplay.css';

function ResultsDisplay({ recommendations }) {
    if (!recommendations) {
        return (
            <div className="results-display">
                <div className="empty-state">
                    <span className="empty-icon">📐</span>
                    <p>Enter room dimensions to see recommendations</p>
                </div>
            </div>
        );
    }

    const { maxSofaLength, idealTVSize, rugDimensions, viewingDistance } = recommendations;

    return (
        <div className="results-display">
            <h2>Recommendations</h2>

            <div className="results-grid">
                <div className="result-card">
                    <div className="result-icon">🛋️</div>
                    <div className="result-content">
                        <h3>Max Sofa Length</h3>
                        <div className="result-value">{maxSofaLength} ft</div>
                        <p className="result-explanation">
                            Based on the 2/3 rule, your sofa should be no longer than {maxSofaLength} feet
                            to maintain proper room balance and walkway space.
                        </p>
                    </div>
                </div>

                <div className="result-card">
                    <div className="result-icon">📺</div>
                    <div className="result-content">
                        <h3>Ideal TV Size</h3>
                        <div className="result-value">{idealTVSize}"</div>
                        <p className="result-explanation">
                            For a viewing distance of approximately {viewingDistance.toFixed(1)} feet,
                            a {idealTVSize}-inch TV provides the optimal viewing experience.
                        </p>
                    </div>
                </div>

                <div className="result-card">
                    <div className="result-icon">🎨</div>
                    <div className="result-content">
                        <h3>Recommended Rug</h3>
                        <div className="result-value">
                            {rugDimensions.length} × {rugDimensions.width} ft
                        </div>
                        <p className="result-explanation">
                            This rug size leaves a 2-foot border of flooring visible around the edges,
                            creating a balanced, spacious look.
                        </p>
                    </div>
                </div>
            </div>

            <div className="tips-section">
                <h3>💡 Pro Tips</h3>
                <ul>
                    <li>Leave at least 30-36 inches of walkway space around furniture</li>
                    <li>Position your sofa 8-10 feet from the TV for comfortable viewing</li>
                    <li>Ensure at least the front legs of furniture sit on the rug</li>
                    <li>Consider room traffic flow when placing furniture</li>
                </ul>
            </div>
        </div>
    );
}

export default ResultsDisplay;
