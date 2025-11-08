import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, useGLTF } from '@react-three/drei';
import './airambulance.css';

function AirplaneModel({ rotation = [0, 0, 0], emergency = false }) {
  const [propRotation, setPropRotation] = React.useState(0);
  
  // Animate propeller
  React.useEffect(() => {
    let frame;
    const animate = () => {
      setPropRotation(r => r + (emergency ? 0.5 : 0.3));
      frame = requestAnimationFrame(animate);
    };
    animate();
    return () => cancelAnimationFrame(frame);
  }, [emergency]);

  return (
    <group rotation={rotation}>
      {/* Fuselage */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.5, 0.7, 4, 8]} />
        <meshStandardMaterial 
          color={emergency ? "#ff4b4b" : "#1e90ff"} 
          metalness={0.6} 
          roughness={0.4}
          emissive={emergency ? "#ff0000" : "#000000"}
          emissiveIntensity={emergency ? 0.5 : 0}
        />
      </mesh>

      {/* Cockpit */}
      <mesh position={[0, 0.3, -1.8]}>
        <sphereGeometry args={[0.5, 8, 8, 0, Math.PI]} />
        <meshStandardMaterial 
          color={emergency ? "#a03030" : "#135293"} 
          metalness={0.7} 
          roughness={0.3} 
        />
      </mesh>

      {/* Wings */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[6, 0.1, 1]} />
        <meshStandardMaterial 
          color={emergency ? "#ff4b4b" : "#1e90ff"} 
          metalness={0.6} 
          roughness={0.4}
        />
      </mesh>

      {/* Tail */}
      <mesh position={[0, 0.8, 1.8]}>
        <boxGeometry args={[1.2, 1.2, 0.1]} />
        <meshStandardMaterial 
          color={emergency ? "#a03030" : "#135293"} 
          metalness={0.6} 
          roughness={0.4} 
        />
      </mesh>

      {/* Medical Cross */}
      <group position={[0, 0.26, 0]}>
        <mesh>
          <boxGeometry args={[0.4, 0.1, 0.8]} />
          <meshStandardMaterial 
            color="#e04b4b"
            emissive="#ff0000"
            emissiveIntensity={emergency ? 0.8 : 0.2}
          />
        </mesh>
        <mesh>
          <boxGeometry args={[0.8, 0.1, 0.4]} />
          <meshStandardMaterial 
            color="#e04b4b"
            emissive="#ff0000"
            emissiveIntensity={emergency ? 0.8 : 0.2}
          />
        </mesh>
      </group>

      {/* Propellers */}
      <group position={[0, 0, -2.2]} rotation={[0, 0, propRotation]}>
        <mesh>
          <boxGeometry args={[0.1, 1.2, 0.1]} />
          <meshStandardMaterial color="#666" metalness={0.8} />
        </mesh>
        <mesh>
          <boxGeometry args={[1.2, 0.1, 0.1]} />
          <meshStandardMaterial color="#666" metalness={0.8} />
        </mesh>
      </group>

      {/* Emergency Lights */}
      {emergency && (
        <group>
          <pointLight 
            position={[-2, 0, 0]} 
            color="#ff0000" 
            intensity={2} 
            distance={5}
          />
          <pointLight 
            position={[2, 0, 0]} 
            color="#ff0000" 
            intensity={2} 
            distance={5}
          />
        </group>
      )}
    </group>
  );
}

const Scene = ({ emergency = false, intensity = 1 }) => {
  const [rotation, setRotation] = React.useState([0, 0, 0]);

  React.useEffect(() => {
    let frame;
    const animate = () => {
      setRotation(r => [
        r[0] + Math.sin(Date.now() / 2000) * 0.005 * intensity,
        r[1] + 0.002 * intensity,
        r[2] + Math.cos(Date.now() / 2000) * 0.003 * intensity
      ]);
      frame = requestAnimationFrame(animate);
    };
    animate();
    return () => cancelAnimationFrame(frame);
  }, [intensity]);

  return (
    <>
      <ambientLight intensity={0.8} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <AirplaneModel rotation={rotation} />
      <OrbitControls 
        enableZoom={false}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 2}
      />
      <Environment preset="sunset" />
    </>
  );
};

const HUD = ({ flightData, onStatusChange }) => {
  const getStatusClass = (status) => {
    switch (status) {
      case 'EMERGENCY': return 'danger';
      case 'IN_TRANSIT': return 'warning';
      case 'AVAILABLE': return 'success';
      default: return '';
    }
  };

  const getStatusEmoji = (status) => {
    switch (status) {
      case 'EMERGENCY': return '🚨';
      case 'IN_TRANSIT': return '✈️';
      case 'AVAILABLE': return '✅';
      default: return '⚪';
    }
  };

  return (
    <div className={`hud-panel ${flightData.status.toLowerCase()}`}>
      <div className="hud-section">
        <div className="hud-row highlight">
          <span className="hud-label">Status</span>
          <span className={`hud-value ${getStatusClass(flightData.status)}`}>
            {flightData.status.replace('_', ' ')} {getStatusEmoji(flightData.status)}
          </span>
        </div>
        
        <div className="hud-row">
          <span className="hud-label">Flight Mode</span>
          <span className="hud-value">{flightData.flightMode}</span>
        </div>
      </div>

      <div className="hud-section">
        <div className="hud-row">
          <span className="hud-label">Altitude</span>
          <span className="hud-value">{flightData.altitude} ft</span>
        </div>
        <div className="hud-row">
          <span className="hud-label">Speed</span>
          <span className="hud-value">{flightData.speed} knots</span>
        </div>
        <div className="hud-row">
          <span className="hud-label">Heading</span>
          <span className="hud-value">{flightData.heading}° {flightData.headingLabel}</span>
        </div>
      </div>

      <div className="hud-section">
        <div className="hud-row">
          <span className="hud-label">Engine Temp</span>
          <span className={`hud-value ${flightData.engineTemp > 95 ? 'warning' : ''}`}>
            {flightData.engineTemp}°C
          </span>
        </div>
        <div className="hud-row">
          <span className="hud-label">Fuel Level</span>
          <span className={`hud-value ${flightData.fuel < 30 ? 'warning' : ''}`}>
            {flightData.fuel}%
          </span>
        </div>
        <div className="hud-row">
          <span className="hud-label">Wind</span>
          <span className="hud-value">{flightData.windSpeed} kts {flightData.windDirection}</span>
        </div>
      </div>

      <div className="hud-section">
        <div className="hud-row">
          <span className="hud-label">ETA</span>
          <span className="hud-value">{flightData.eta || 'N/A'}</span>
        </div>
        <div className="hud-row">
          <span className="hud-label">Weather</span>
          <span className="hud-value">{flightData.weather.condition} {flightData.weather.icon}</span>
        </div>
      </div>

      <div className="hud-controls">
        <div className="hud-button-group">
          <button 
            className="hud-button"
            onClick={() => onStatusChange('AVAILABLE')}
          >
            Set Available
          </button>
          <button 
            className="hud-button warning"
            onClick={() => onStatusChange('IN_TRANSIT')}
          >
            Start Transit
          </button>
          <button 
            className="hud-button danger"
            onClick={() => onStatusChange('EMERGENCY')}
          >
            Emergency Mode
          </button>
        </div>
        <button className="hud-button primary">Dispatch Aircraft</button>
      </div>
    </div>
  );
};

const getHeadingLabel = (heading) => {
  const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const index = Math.round(heading / 45) % 8;
  return directions[index];
};

const AirAmbulance = ({ size = 320 }) => {
  const [flightData, setFlightData] = React.useState({
    status: 'AVAILABLE',
    flightMode: 'AUTO',
    altitude: 5000,
    speed: 180,
    heading: 45,
    headingLabel: 'NE',
    fuel: 85,
    engineTemp: 82,
    windSpeed: 12,
    windDirection: 'NW',
    eta: null,
    weather: {
      condition: 'Clear',
      icon: '☀️'
    }
  });

  // Update flight data periodically
  React.useEffect(() => {
    const timer = setInterval(() => {
      setFlightData(data => {
        const newHeading = (data.heading + 0.5) % 360;
        const emergencyMode = data.status === 'EMERGENCY';
        
        return {
          ...data,
          altitude: data.altitude + Math.sin(Date.now() / 1000) * (emergencyMode ? 30 : 10),
          speed: data.speed + Math.sin(Date.now() / 2000) * (emergencyMode ? 5 : 2),
          heading: newHeading,
          headingLabel: getHeadingLabel(newHeading),
          fuel: Math.max(0, data.fuel - (emergencyMode ? 0.05 : 0.01)),
          engineTemp: data.engineTemp + Math.sin(Date.now() / 3000) * (emergencyMode ? 2 : 0.5),
          windSpeed: 12 + Math.sin(Date.now() / 5000) * 3,
        };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleStatusChange = (newStatus) => {
    setFlightData(data => ({
      ...data,
      status: newStatus,
      flightMode: newStatus === 'EMERGENCY' ? 'MANUAL' : 'AUTO',
      eta: newStatus === 'IN_TRANSIT' ? '15:45 EST' : null
    }));
  };

  return (
    <div className="air-ambulance-root" style={{ width: size }}>
      <div className="model-view">
        <Canvas camera={{ position: [0, 2, 8], fov: 45 }}>
          <Suspense fallback={null}>
            <Scene 
              emergency={flightData.status === 'EMERGENCY'}
              intensity={flightData.status === 'EMERGENCY' ? 2 : 1}
            />
          </Suspense>
        </Canvas>
      </div>
      <HUD 
        flightData={{
          ...flightData,
          altitude: Math.round(flightData.altitude),
          speed: Math.round(flightData.speed),
          heading: Math.round(flightData.heading),
          fuel: Math.round(flightData.fuel),
          engineTemp: Math.round(flightData.engineTemp),
          windSpeed: Math.round(flightData.windSpeed)
        }}
        onStatusChange={handleStatusChange}
      />
    </div>
  );
};

export default AirAmbulance;
