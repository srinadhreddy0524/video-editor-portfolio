import { Canvas } from '@react-three/fiber'
import { Float, Text } from '@react-three/drei'

export default function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 0, 6] }}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 3, 3]} />

      <Float speed={2} rotationIntensity={0.4} floatIntensity={0.6}>
        <Text
          fontSize={0.9}
          color="white"
          anchorX="center"
          anchorY="middle"
        >
          EDIT • MOTION • STORY
        </Text>
      </Float>
    </Canvas>
  )
}
