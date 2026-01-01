import { useEffect, useRef } from "react";
import MindMap from "./components/MindMap";
import { downloadPNG } from "./utils/mindMapUtils";
import { useMindMapStore } from "./store/useMindMapStore";

// JSON DATA
import MindMapData from "./data/HumanBodyVitamins.json";
import MarkegintData from "./data/MarketingStrategy.json";

export default function App() {
  const containerRef = useRef<HTMLDivElement | any>(null);

  const buttonsList = [
    {
      btnText: "📂 Expand All ",
      btnBgColor: "bg-[#7C93F0]",
    },
    {
      btnText: "📁 Collapse All ",
      btnBgColor: "bg-[#17A2B8]",
    },
    {
      btnText: "⬇️ Drill Down ",
      btnBgColor: "bg-[#17A2B8]",
    },
    {
      btnText: "⬆️ Drill Up",
      btnBgColor: "bg-[#17A2B8]",
    },
    {
      btnText: "🎯 Fit View",
      btnBgColor: "bg-[#17A2B8]",
    },
    {
      btnText: "➕ Add New",
      btnBgColor: "bg-[#17A2B8]",
    },
    {
      btnText: "📚 Full Documentation",
      btnBgColor: "bg-[#28A745]",
    },
    {
      btnText: "💾 Download",
      btnBgColor: "bg-[#17A2B8]",
      onclick: () => downloadPNG({ containerRef }),
    },
  ];

  const { currentNodeId, currentTitle, currentSummary, setCurrentNode } =
    useMindMapStore();

  useEffect(() => {
    setCurrentNode(
      MindMapData.id,
      MindMapData?.info || "",
      MindMapData.summary || ""
    );
  }, [setCurrentNode]);

  return (
    <div className="w-screen h-screen overflow-hidden bg-[#2D3748] flex">
      <div className="w-[70%] relative h-full">
        <MindMap data={MindMapData} containerRef={containerRef} />

        <div className="w-full absolute flex flex-row top-3 left-2 gap-2 flex-wrap">
          {buttonsList.map((button, index) => (
            <button
              onClick={button.onclick}
              key={index}
              className={`${
                button.onclick
                  ? "cursor-pointer"
                  : "cursor-not-allowed opacity-75"
              } ${
                button.btnBgColor
              } text-xs font-semibold  px-3 py-2 text-white rounded-md`}
            >
              {button.btnText}{" "}
            </button>
          ))}
        </div>
      </div>
      <div className="w-[30%] z-100 bg-[#2D3748] gap-4 h-full border-l-2 border-[#485366] flex flex-col p-6">
        <div className="w-full h-25 rounded-xl px-4 py-2 bg-linear-to-r from-[#7A91EF] to-[#6C83E8] shadow-lg">
          <h1 className="text-[20px] font-bold text-white">
            Architecture Documentation
          </h1>
          <h2 className=" text-sm text-white/90">
            Interactive component visualisation
          </h2>
        </div>
        <div className="w-full capitalize bg-[#1A202C] px-3 py-2 text-sm text-[#7C93EC] border-b-[0.5px] border-[#495467]">
          {currentNodeId}
        </div>
        <div className="flex w-full flex-col gap-2">
          <h2 className="text-[#7C93EC]">{currentTitle}</h2>
          <div className="w-full flex items-center justify-between">
            <span className="text-white text-sm font-bold">SUMMARY:</span>
            <button className="text-xs text-[#7C93EC] cursor-pointer flex items-center justify-center font-bold">
              ✏️<span>Edit</span>
            </button>
          </div>
          <p className="text-white text-base">{currentSummary}</p>
        </div>
      </div>
    </div>
  );
}
