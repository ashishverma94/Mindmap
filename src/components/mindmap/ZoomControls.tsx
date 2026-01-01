import React from "react";

type ZoomControlsProps = {
  scale: number;
  setScale: React.Dispatch<React.SetStateAction<number>>;
};

export const ZoomControls: React.FC<ZoomControlsProps> = ({
  scale,
  setScale,
}) => {
  const MIN_SCALE = 0.4;
  const MAX_SCALE = 2.5;
  const STEP = 0.1;

  return (
    <div className="absolute bottom-6 right-6 flex flex-col gap-2 z-50">
      <button
        onClick={() => setScale((s) => Math.min(s + STEP, MAX_SCALE))}
        disabled={scale >= MAX_SCALE}
        className="cursor-pointer w-10 h-10 rounded-full bg-white shadow text-xl font-bold"
        type="button"
      >
        ➕
      </button>
      <button
        onClick={() => setScale((s) => Math.max(s - STEP, MIN_SCALE))}
        disabled={scale <= MIN_SCALE}
        className="cursor-pointer w-10 h-10 rounded-full bg-white shadow text-xl font-bold"
        type="button"
      >
        ➖
      </button>
    </div>
  );
};
