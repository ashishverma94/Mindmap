import React from "react";

type Line = {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  highlighted: boolean;
};

type MindMapLinesProps = {
  lines: Line[];
  containerWidth: number;
  containerHeight: number;
};

export const MindMapLines: React.FC<MindMapLinesProps> = ({
  lines,
  containerWidth,
  containerHeight,
}) => {
  return (
    <svg
      width={containerWidth}
      height={containerHeight}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        pointerEvents: "none",
        zIndex: 0,
        overflow: "visible",
      }}
    >
      {lines.map((line, i) => (
        <line
          key={i}
          x1={line.x1 + containerWidth / 2}
          y1={line.y1 + containerHeight / 2}
          x2={line.x2 + containerWidth / 2}
          y2={line.y2 + containerHeight / 2}
          stroke={line.highlighted ? "#38BDF8" : "#64748B"}
          strokeWidth={line.highlighted ? 3 : 1.5}
          opacity={line.highlighted ? 1 : 0.3}
        />
      ))}
    </svg>
  );
};
