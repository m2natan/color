// pages/index.tsx
"use client";
import { findContrastingColors } from './utility/colorUtility';
import ColorPicker from './component/colorPicker';
import ColorResult from './component/colorResult';
import { useState } from 'react';


export default function Home() {
  const [inputColor, setInputColor] = useState("");

  const handleColorChange = (hex: string) => {
    setInputColor(hex);
  };

  return (
    <div style={{ padding: '40px', fontFamily: 'sans-serif' }}>
      <h1>Contrast Color Tool</h1>
      <p>Select a color to find contrasting colors:</p>
      <ColorPicker onChange={handleColorChange} />
      <ColorResult inputColor={inputColor} />
    </div>
  );
}
