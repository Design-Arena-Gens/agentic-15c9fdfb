import { Suspense, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, PerspectiveCamera, Float } from '@react-three/drei'
import * as THREE from 'three'
import './App.css'
import { Volume2, VolumeX, Maximize2, Minimize2, RotateCcw } from 'lucide-react'

function AirPodCase() {
  const meshRef = useRef<THREE.Mesh>(null)
  
  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
      <group>
        <mesh ref={meshRef} castShadow receiveShadow>
          <boxGeometry args={[2.5, 1.2, 3]} />
          <meshStandardMaterial 
            color="#ffffff"
            metalness={0.1}
            roughness={0.2}
            envMapIntensity={1}
          />
        </mesh>
        
        <mesh position={[0, 0.61, 0]} castShadow>
          <boxGeometry args={[2.5, 0.1, 3]} />
          <meshStandardMaterial 
            color="#f5f5f5"
            metalness={0.2}
            roughness={0.3}
          />
        </mesh>
        
        <mesh position={[0, -0.3, 1.3]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.15, 0.15, 0.3, 32]} />
          <meshStandardMaterial 
            color="#888888"
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
        
        <mesh position={[0, 0, 1.51]}>
          <circleGeometry args={[0.3, 32]} />
          <meshStandardMaterial 
            color="#ffffff"
            metalness={0.1}
            roughness={0.3}
          />
        </mesh>
        
        <mesh position={[0, 0, 1.52]}>
          <circleGeometry args={[0.08, 32]} />
          <meshStandardMaterial 
            color="#00ff00"
            emissive="#00ff00"
            emissiveIntensity={0.5}
          />
        </mesh>
      </group>
    </Float>
  )
}

function AirPod({ position, rotation }: { position: [number, number, number], rotation: [number, number, number] }) {
  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={0.3}>
      <group position={position} rotation={rotation}>
        <mesh castShadow>
          <capsuleGeometry args={[0.25, 1.5, 16, 32]} />
          <meshStandardMaterial 
            color="#ffffff"
            metalness={0.1}
            roughness={0.2}
          />
        </mesh>
        
        <mesh position={[0, -1, 0]} rotation={[0, 0, Math.PI / 4]}>
          <capsuleGeometry args={[0.15, 0.8, 16, 32]} />
          <meshStandardMaterial 
            color="#ffffff"
            metalness={0.1}
            roughness={0.2}
          />
        </mesh>
        
        <mesh position={[0, 0.8, 0]}>
          <sphereGeometry args={[0.28, 32, 32]} />
          <meshStandardMaterial 
            color="#ffffff"
            metalness={0.1}
            roughness={0.2}
          />
        </mesh>
        
        <mesh position={[0.15, 0.8, 0]}>
          <sphereGeometry args={[0.12, 16, 16]} />
          <meshStandardMaterial 
            color="#333333"
            metalness={0.5}
            roughness={0.5}
          />
        </mesh>
      </group>
    </Float>
  )
}

function Scene({ showCase }: { showCase: boolean }) {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 2, 8]} fov={50} />
      <OrbitControls 
        enablePan={true}
        enableZoom={true}
        enableRotate={true}
        minDistance={3}
        maxDistance={15}
        autoRotate={false}
        autoRotateSpeed={0.5}
      />
      
      <ambientLight intensity={0.5} />
      <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
      <pointLight position={[-10, -10, -10]} intensity={0.5} />
      
      <Suspense fallback={null}>
        {showCase ? (
          <AirPodCase />
        ) : (
          <>
            <AirPod position={[-1.5, 0, 0]} rotation={[0, 0, Math.PI / 6]} />
            <AirPod position={[1.5, 0, 0]} rotation={[0, Math.PI, -Math.PI / 6]} />
          </>
        )}
        <Environment preset="city" />
      </Suspense>
      
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]} receiveShadow>
        <planeGeometry args={[100, 100]} />
        <shadowMaterial opacity={0.2} />
      </mesh>
    </>
  )
}

function App() {
  const [showCase, setShowCase] = useState(true)
  const [autoRotate, setAutoRotate] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen()
      setIsFullscreen(true)
    } else {
      document.exitFullscreen()
      setIsFullscreen(false)
    }
  }

  const resetCamera = () => {
    window.location.reload()
  }

  return (
    <div className="w-screen h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 z-10 p-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">AirPods Pro</h1>
            <p className="text-gray-300 text-lg">Interactive 3D Experience</p>
          </div>
          
          <div className="flex gap-4">
            <button
              onClick={() => setShowCase(!showCase)}
              className="px-6 py-3 bg-white/10 backdrop-blur-md text-white rounded-xl hover:bg-white/20 transition-all border border-white/20 font-medium"
            >
              {showCase ? 'View AirPods' : 'View Case'}
            </button>
            <button
              onClick={() => setAutoRotate(!autoRotate)}
              className="p-3 bg-white/10 backdrop-blur-md text-white rounded-xl hover:bg-white/20 transition-all border border-white/20"
              title={autoRotate ? 'Disable Auto-Rotate' : 'Enable Auto-Rotate'}
            >
              {autoRotate ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            </button>
            <button
              onClick={resetCamera}
              className="p-3 bg-white/10 backdrop-blur-md text-white rounded-xl hover:bg-white/20 transition-all border border-white/20"
              title="Reset Camera"
            >
              <RotateCcw className="w-5 h-5" />
            </button>
            <button
              onClick={toggleFullscreen}
              className="p-3 bg-white/10 backdrop-blur-md text-white rounded-xl hover:bg-white/20 transition-all border border-white/20"
              title="Toggle Fullscreen"
            >
              {isFullscreen ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-8 z-10 bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 max-w-md">
        <h3 className="text-white font-semibold text-xl mb-3">Features</h3>
        <ul className="space-y-2 text-gray-200">
          <li className="flex items-start gap-2">
            <span className="text-purple-400">•</span>
            <span>Rotate, zoom, and pan with your mouse</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-purple-400">•</span>
            <span>Toggle between case and AirPods view</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-purple-400">•</span>
            <span>Realistic 3D models with lighting</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-purple-400">•</span>
            <span>Smooth animations and floating effects</span>
          </li>
        </ul>
      </div>

      <div className="absolute bottom-8 right-8 z-10">
        <div className="bg-white/10 backdrop-blur-md rounded-2xl px-6 py-4 border border-white/20">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-white font-medium">Connected</span>
          </div>
          <div className="mt-2 text-gray-300 text-sm">
            Battery: 100%
          </div>
        </div>
      </div>

      <Canvas shadows>
        <Scene showCase={showCase} />
      </Canvas>
    </div>
  )
}

export default App
