import { useState, useRef } from "react";
import { GridBackground } from "./mindmap/GridBackground";
import { ZoomControls } from "./mindmap/ZoomControls";
import { MindMapLines } from "./mindmap/MindMapLines";
import { useMindMapStore } from "../store/useMindMapStore";

export type MindMapNode = {
  id: string;
  title: string;
  children?: MindMapNode[];
  info?: string;
  summary: string;
};

const COLORS = ["#90CAF9", "#A5D6A7", "#FFCC80", "#E1BEE7"];
const BORDERCOLORS = ["#1976D2", "#367F3E", "#C56B11", "#a855f7"];

type PositionedNode = {
  node: MindMapNode;
  x: number;
  y: number;
  level: number;
  parent?: PositionedNode;
};

type MindMapProps = {
  data: MindMapNode;
  containerRef: React.RefObject<HTMLDivElement | null>;
};

const CONTAINER_SIZE = { width: 1200, height: 900 };

export default function MindMap({ data, containerRef }: MindMapProps) {
  const { setCurrentNode } = useMindMapStore();

  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [scale, setScale] = useState(1);
  const dragging = useRef(false);
  const lastPos = useRef({ x: 0, y: 0 });
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [editingNodeId, setEditingNodeId] = useState<string | null>(null);
  const [editingValue, setEditingValue] = useState("");

  const [openNodes, setOpenNodes] = useState<Set<string>>(new Set());

  const onMouseDown = (e: React.MouseEvent) => {
    dragging.current = true;
    lastPos.current = { x: e.clientX, y: e.clientY };
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!dragging.current) return;
    const dx = e.clientX - lastPos.current.x;
    const dy = e.clientY - lastPos.current.y;
    setOffset((o) => ({ x: o.x + dx, y: o.y + dy }));
    lastPos.current = { x: e.clientX, y: e.clientY };
  };

  const onMouseUp = () => {
    dragging.current = false;
  };

  const onMouseLeave = () => {
    dragging.current = false;
  };

  const toggleNodeOpen = (id: string) => {
    setOpenNodes((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) newSet.delete(id);
      else newSet.add(id);
      return newSet;
    });
  };

  const visibleNodes: PositionedNode[] = [];
  const MIN_RADIUS = 60;

  function traverse(
    node: MindMapNode,
    x: number,
    y: number,
    level: number,
    startAngle: number,
    endAngle: number,
    radius: number,
    parent?: PositionedNode
  ) {
    const currentNode: PositionedNode = { node, x, y, level, parent };
    visibleNodes.push(currentNode);

    if (!node.children || node.children.length === 0) return;
    if (!openNodes.has(node.id)) return;

    const children = node.children;
    const availableAngle = endAngle - startAngle;

    const MIN_SLICE = Math.PI / 10;
    const slice = Math.max(availableAngle / children.length, MIN_SLICE);

    const nextRadius = Math.max(
      MIN_RADIUS * (children.length + level) * 0.9,
      MIN_RADIUS
    );

    children.forEach((child, index) => {
      const angle = startAngle + slice * index + slice / 2;
      const childX = x + nextRadius * Math.cos(angle);
      const childY = y + nextRadius * Math.sin(angle);

      traverse(
        child,
        childX,
        childY,
        level + 1,
        angle - slice / 2,
        angle + slice / 2,
        nextRadius,
        currentNode
      );
    });
  }

  traverse(data, 0, 0, 0, 0, Math.PI * 2, 340);

  const highlightedNodeIds = new Set<string>();

  if (selectedNodeId) {
    const collect = (id: string) => {
      highlightedNodeIds.add(id);

      visibleNodes.forEach((n) => {
        if (n.parent?.node.id === id) {
          collect(n.node.id);
        }
      });
    };

    collect(selectedNodeId);
  }

  const lines = visibleNodes
    .filter((n) => n.parent)
    .map((n) => {
      // Node radius matches half of node size from above
      const NODE_RADIUS = Math.max(30, 60 * Math.pow(0.85, n.level)) / 2;
      const parentRadius =
        Math.max(30, 60 * Math.pow(0.85, n.parent!.level)) / 2;

      const dx = n.x - n.parent!.x;
      const dy = n.y - n.parent!.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      const unitX = dx / dist;
      const unitY = dy / dist;

      const highlighted =
        highlightedNodeIds.has(n.node.id) &&
        highlightedNodeIds.has(n.parent!.node.id);

      return {
        x1: n.parent!.x + unitX * parentRadius,
        y1: n.parent!.y + unitY * parentRadius,
        x2: n.x - unitX * NODE_RADIUS,
        y2: n.y - unitY * NODE_RADIUS,
        highlighted,
      };
    });

  return (
    <div className="relative w-full h-full bg-gray-900 select-none">
      <GridBackground />

      {/* Graph container */}
      <div
        ref={containerRef}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseLeave}
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: CONTAINER_SIZE.width,
          height: CONTAINER_SIZE.height,
          transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale}) translate(-50%, -50%)`,
          transformOrigin: "center",
          cursor: dragging.current ? "grabbing" : "grab",
        }}
      >
        <MindMapLines
          lines={lines}
          containerWidth={CONTAINER_SIZE.width}
          containerHeight={CONTAINER_SIZE.height}
        />
        {/* Nodes */}
        {visibleNodes.map(({ node, x, y, level }) => {
          const bgColor = COLORS[level % COLORS.length];
          const fontSize = Math.max(10, 15 - level * 1.5);
          const borderColor = BORDERCOLORS[level % BORDERCOLORS.length];
          const isHighlighted =
            !selectedNodeId || highlightedNodeIds.has(node.id);

          return (
            <div
              key={node.id}
              onClick={() => {
                setCurrentNode(node.id, node.title || "", node.summary);
                setSelectedNodeId(node.id);
                toggleNodeOpen(node.id);
              }}
              className={`absolute group min-h-6 px-2 py-2 rounded-[9999px] flex items-center justify-center text-black font-semibold tracking-wide text-center cursor-pointer shadow-lg word-break-wrap max-w-30`}
              style={{
                top: y + CONTAINER_SIZE.height / 2,
                left: x + CONTAINER_SIZE.width / 2,
                transform: "translate(-50%, -50%)",
                backgroundColor: bgColor,
                fontSize,
                border: `3.5px solid ${borderColor}`,
                opacity: isHighlighted ? 1 : 0.8,
                boxShadow: isHighlighted
                  ? "0 0 16px rgba(56,189,248,0.8)"
                  : "none",
              }}
            >
              {node.info && (
                <div className=" absolute rounded-md bottom-full left-1/2 -translate-x-1/2 mb-2 whitespace-nowrap text-xs text-white px-2 py-1 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none ">
                  {node.info}
                </div>
              )}

              {editingNodeId === node.id ? (
                <input
                  autoFocus
                  value={editingValue}
                  onChange={(e) => setEditingValue(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      node.title = editingValue;
                      setEditingNodeId(null);
                    }
                    if (e.key === "Escape") {
                      setEditingNodeId(null);
                    }
                  }}
                  className="bg-transparent outline-none text-center w-full text-black font-semibold "
                />
              ) : (
                node.title
              )}

              <div className="w-20 opacity-0 group-hover:opacity-100 absolute -right-16.5 pl-6 text-nowrap text-white justify-center items-center flex">
                <span
                  onClick={(e) => {
                    e.stopPropagation();
                    setEditingNodeId(node.id);
                    setEditingValue(node.title);
                  }}
                  className="rounded-full border-white border px-2 py-0.5"
                >
                  ✏️ Edit
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <ZoomControls scale={scale} setScale={setScale} />
    </div>
  );
}
