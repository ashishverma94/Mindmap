# Interactive Mind Map App

## Overview
This app shows ideas and information in a visual map. You can click on nodes to see details, open or close branches, move around the map, and even download it as an image.

## Technologies
- **React** – UI components and state management
- **Tailwind CSS** – Styling and responsive layout

## Libraries
- **Zustand** – Stores current node state for right sidebar updates
- **html-to-image** – Exports the mind map as a PNG image

## Architecture
- **Data Layer:** Mind map JSON with `id`, `title`, `info`, `summary`, and `children`
- **State Layer:** Zustand manages selected node details
- **UI Layer:** MindMap component renders nodes recursively, handles panning, zooming, and node interaction

## Data Flow
1. JSON data is passed to `MindMap` component
2. Component recursively positions nodes and draws lines
3. Clicking a node updates Zustand store
4. Sidebar displays `title` and `summary` of selected node
5. Users can download the map as PNG via `html-to-image`

## Assumptions
- The mind map may grow large and overflow the visible area.
- Users can **drag** the map to see hidden nodes.
- **Zoom in and out** is available to adjust the view and fit nodes into the screen.
