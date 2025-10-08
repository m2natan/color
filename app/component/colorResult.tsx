// components/ColorResult.tsx
import { FC, useState } from "react";
import {
  findContrastingColor,
  findSplitComplementaryColors,
  findTriadicColors,
} from "../utility/colorUtility";

interface ColorResultProps {
  inputColor: string;
}

const ColorResult: FC<ColorResultProps> = ({ inputColor }) => {
  const [copied, setCopied] = useState(false);
  
  if (!inputColor) return null;
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(inputColor);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy: ", err);
    }
  };
  return (
    <div>
      <div className="flex flex-col items-start w-100 mt-20">
        {/* Sentence at the top */}
        <p className="w-20 mb-4">Complementary</p>

        {/* Colors at the bottom */}
        <div className="flex justify-between w-full">
          <div
            className="w-40 h-100 ml-auto"
            style={{ backgroundColor: inputColor }}
          ></div>
          <div
            className="w-40 h-100 mr-auto"
            style={{ backgroundColor: findContrastingColor(inputColor) }}
          ></div>
        </div>
      </div>

      <div className="flex flex-col items-start w-140 mt-20">
        {/* Sentence at the top */}
        <p className="w-20 mb-4">SplitComplementary</p>

        {/* Colors at the bottom */}
        <div className="flex justify-between w-full">
          <div
            className="w-40 h-100 ml-auto"
            style={{ backgroundColor: inputColor }}
          ></div>
          <div
            className="w-40 h-100 mx-0"
            style={{
              backgroundColor: findSplitComplementaryColors(inputColor).split_complementary_1,
            }}
          ></div>
          <div
            className="w-40 h-100 mr-auto"
            style={{
              backgroundColor: findSplitComplementaryColors(inputColor).split_complementary_2,
            }}
          ></div>
        </div>
      </div>

      <div className="flex flex-col items-start w-140 mt-20">
        {/* Sentence at the top */}
        <p className=" w-20 mb-4">Triadic Colors</p>

        {/* Colors at the bottom */}
        <div className="flex justify-between w-full">
          <div
            className="w-40 h-100 ml-auto"
            style={{ backgroundColor: inputColor }}
          ></div>
          <div
            className="w-40 h-100 mx-0"
            style={{
              backgroundColor: findTriadicColors(inputColor).triadic_1,
            }}
          ></div>
          <div
            className="w-40 h-100 mr-auto"
            style={{
              backgroundColor: findTriadicColors(inputColor).triadic_2,
            }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default ColorResult;
