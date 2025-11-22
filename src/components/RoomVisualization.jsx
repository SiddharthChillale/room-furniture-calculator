import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Text } from '@react-three/drei';
import './RoomVisualization.css';

function Room({ length, width, height }) {
    // Scale down for better visualization (1 foot = 0.3 units)
    const scale = 0.3;
    const l = length * scale;
    const w = width * scale;
    const h = height * scale;

    return (
        <group>
            {/* Floor */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
                <planeGeometry args={[l, w]} />
                <meshStandardMaterial color="#2a2a2a" />
            </mesh>

            {/* Back Wall */}
            <mesh position={[0, h / 2, -w / 2]} receiveShadow>
                <planeGeometry args={[l, h]} />
                <meshStandardMaterial color="#3a3a3a" side={2} />
            </mesh>

            {/* Left Wall */}
            <mesh position={[-l / 2, h / 2, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
                <planeGeometry args={[w, h]} />
                <meshStandardMaterial color="#353535" side={2} />
            </mesh>

            {/* Right Wall */}
            <mesh position={[l / 2, h / 2, 0]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
                <planeGeometry args={[w, h]} />
                <meshStandardMaterial color="#353535" side={2} />
            </mesh>

            {/* Grid lines on floor for reference */}
            <gridHelper args={[Math.max(l, w), 10, '#444444', '#333333']} position={[0, 0.01, 0]} />
        </group>
    );
}

function Sofa({ length, width }) {
    const scale = 0.3;
    const sofaLength = length * scale;
    const sofaDepth = 3 * scale; // 3 feet deep
    const sofaHeight = 2.5 * scale; // 2.5 feet high
    const w = width * scale;

    return (
        <group position={[0, sofaHeight / 2, w / 2 - sofaDepth / 2 - 0.3]}>
            {/* Sofa base */}
            <mesh castShadow>
                <boxGeometry args={[sofaLength, sofaHeight, sofaDepth]} />
                <meshStandardMaterial color="#667eea" />
            </mesh>
            {/* Sofa back */}
            <mesh position={[0, sofaHeight / 2, -sofaDepth / 4]} castShadow>
                <boxGeometry args={[sofaLength, sofaHeight, sofaDepth / 2]} />
                <meshStandardMaterial color="#5a6fd8" />
            </mesh>
        </group>
    );
}

function TV({ size, length, width }) {
    const scale = 0.3;
    const tvWidth = (size * 0.87 / 12) * scale; // Convert diagonal to width (assuming 16:9)
    const tvHeight = (size * 0.49 / 12) * scale; // Convert diagonal to height
    const tvDepth = 0.1 * scale;
    const w = width * scale;

    return (
        <group position={[0, tvHeight / 2 + 0.5 * scale, -w / 2 + tvDepth]}>
            {/* TV Screen */}
            <mesh castShadow>
                <boxGeometry args={[tvWidth, tvHeight, tvDepth]} />
                <meshStandardMaterial color="#111111" />
            </mesh>
            {/* Screen glow */}
            <mesh position={[0, 0, -tvDepth / 2]}>
                <planeGeometry args={[tvWidth * 0.95, tvHeight * 0.95]} />
                <meshStandardMaterial color="#4a5fd8" emissive="#4a5fd8" emissiveIntensity={0.5} />
            </mesh>
        </group>
    );
}

function Rug({ length, width, roomWidth }) {
    const scale = 0.3;
    const rugLength = length * scale;
    const rugWidth = width * scale;

    return (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} receiveShadow>
            <planeGeometry args={[rugLength, rugWidth]} />
            <meshStandardMaterial color="#8b4789" />
        </mesh>
    );
}

function RoomVisualization({ dimensions, recommendations }) {
    if (!dimensions || !recommendations) {
        return (
            <div className="visualization-container">
                <div className="visualization-placeholder">
                    <span className="placeholder-icon">🏠</span>
                    <p>3D Preview</p>
                </div>
            </div>
        );
    }

    const { length, width, height } = dimensions;
    const { maxSofaLength, idealTVSize, rugDimensions } = recommendations;

    return (
        <div className="visualization-container">
            <div className="visualization-header">
                <h3>3D Room Preview</h3>
                <p className="visualization-hint">🖱️ Drag to rotate • Scroll to zoom</p>
            </div>
            <Canvas shadows className="visualization-canvas">
                <PerspectiveCamera makeDefault position={[8, 6, 8]} />
                <OrbitControls
                    enableDamping
                    dampingFactor={0.05}
                    minDistance={3}
                    maxDistance={20}
                    maxPolarAngle={Math.PI / 2}
                />

                {/* Lighting */}
                <ambientLight intensity={0.4} />
                <directionalLight
                    position={[10, 10, 5]}
                    intensity={0.8}
                    castShadow
                    shadow-mapSize-width={1024}
                    shadow-mapSize-height={1024}
                />
                <pointLight position={[0, height * 0.3 - 0.5, 0]} intensity={0.5} color="#ffffff" />

                {/* Room and furniture */}
                <Room length={length} width={width} height={height} />
                <Sofa length={maxSofaLength} width={width} />
                <TV size={idealTVSize} length={length} width={width} />
                <Rug
                    length={rugDimensions.length}
                    width={rugDimensions.width}
                    roomWidth={width}
                />
            </Canvas>
        </div>
    );
}

export default RoomVisualization;
