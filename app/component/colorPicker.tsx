// components/ColorPicker.tsx
import { useState, FC } from "react";

interface ColorPickerProps {
  onChange: (color: string) => void;
}

const ColorPicker: FC<ColorPickerProps> = ({ onChange }) => {
  const [color, setColor] = useState("#3498DB");

  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(color);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy: ", err);
    }
  };
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setColor(value);
    onChange(value);
  };

  return (
    <div className="flex flex-col items-center gap-3 max-w-[150px] w-full">
      {/* Circle container - will be square and fully occupy width */}
      <div className="w-full aspect-square rounded-full cursor-pointer transition-all duration-200 hover:scale-105 hover:shadow-lg overflow-hidden">
        <div className="w-full h-full" style={{ backgroundColor: color }}>
          <input
            type="color"
            value={color}
            onChange={handleChange}
            className="w-full h-full opacity-0 cursor-pointer"
          />
        </div>
      </div>

      <button
        onClick={handleCopy}
        className="
          text-xs text-white 
          bg-gray-700 bg-opacity-50 
          px-3 py-1 rounded-md 
          transition-all duration-200
          hover:bg-opacity-70 hover:text-white
          active:scale-95
          font-mono
          opacity-50
          flex items-center gap-1
        "
      >
        {copied ? (
          <>
            <svg
              className="w-3 h-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
            Copied!
          </>
        ) : (
          color.toUpperCase()
        )}
      </button>
    </div>
  );
};

export default ColorPicker;
