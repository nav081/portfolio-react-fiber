import React, { useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Text } from "@react-three/drei";

function TypingCode({ lines }) {
  const [displayed, setDisplayed] = useState("");
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplayed((prev) => prev + lines[i]);
      i++;
      if (i >= lines.length) clearInterval(interval);
    }, 200); // typing speed
    return () => clearInterval(interval);
  }, [lines]);

  return (
    <Text
      position={[0, 1.5, 0]}
      fontSize={0.25}
      color="lime"
      anchorX="center"
      anchorY="middle"
    >
      {displayed}
    </Text>
  );
}

function OptionPanel({ text, position, onClick }) {
  return (
    <mesh position={position} onClick={onClick}>
      <boxGeometry args={[1.5, 0.5, 0.1]} />
      <meshStandardMaterial color="purple" />
      <Text position={[0, 0, 0.1]} fontSize={0.2} color="white">
        {text}
      </Text>
    </mesh>
  );
}

export default function Home() {
  const [showOptions, setShowOptions] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowOptions(true), 4000); // show after 4s
    return () => clearTimeout(timer);
  }, []);

  return (
    <Canvas camera={{ position: [0, 2, 8], fov: 75 }}>
      <ambientLight intensity={0.5} />
      <pointLight position={[5, 5, 5]} intensity={1} />

      {/* Simulated code typing */}
      <TypingCode lines={["function helloWorld() {", "console.log('Hello');", "}"]} />

      {/* Options appear after delay */}
      {showOptions && (
        <>
          <OptionPanel text="Option A" position={[-2, -1, 0]} onClick={() => alert("A chosen")} />
          <OptionPanel text="Option B" position={[2, -1, 0]} onClick={() => alert("B chosen")} />
        </>
      )}

      <OrbitControls />
    </Canvas>
  );
}