import React from "react";

type GridBackgroundProps = {
  width?: number;
  height?: number;
  patternSize?: number;
  strokeColor?: string;
  strokeWidth?: number;
  opacity?: number;
};

export const GridBackground: React.FC<GridBackgroundProps> = ({
  width = 10000,
  height = 10000,
  patternSize = 40,
  strokeColor = "#3D4969",
  strokeWidth = 2,
  opacity = 0.35,
}) => {
  return (
    <svg
      className="absolute top-0 left-0 w-full h-full"
      width="100%"
      height="100%"
    >
      <defs>
        <pattern
          id="grid"
          width={patternSize}
          height={patternSize}
          patternUnits="userSpaceOnUse"
        >
          <path
            d={`M ${patternSize} 0 L 0 0 0 ${patternSize}`}
            fill="none"
            stroke={strokeColor}
            strokeWidth={strokeWidth}
            opacity={opacity}
          />
        </pattern>
      </defs>
      <rect
        x={-width / 2}
        y={-height / 2}
        width={width}
        height={height}
        fill="url(#grid)"
      />
    </svg>
  );
};
