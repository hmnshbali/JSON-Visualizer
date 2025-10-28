import React from "react";

export const getColor = (value) => {
  if (Array.isArray(value)) return "#22c55e"; // green for arrays
  if (typeof value === "object" && value !== null) return "#3b82f6"; // blue for objects
  return "#eab308"; // yellow for leaf values
};

export function convertJsonToFlowNodes(jsonData) {
  let nodeId = 1;
  let currentRow = 0; // global row counter
  const nodes = [];
  const edges = [];

  function traverse(key, value, parentId = null, depth = 0) {
    const id = `node-${nodeId++}`; // unique id
    const color = getColor(value);
    const label = typeof value === "object" ? key : `${key}: ${String(value)}`;

    nodes.push({
      id,
      type: parentId === null ? "input" : typeof value === "object" ? "default" : "output",
      data: { label: <div>{label}</div> },
      position: { x: depth * 250, y: currentRow * 100 }, // X = depth, Y = row
      style: { backgroundColor: color, color: "white", borderRadius: 8, padding: 8,fontSize:16,fontWeight:"500" },
    });

    if (parentId) {
      edges.push({
        id: `edge-${parentId}-${id}`,
        source: parentId,
        target: id,
        animated:false,
      });
    }

    currentRow++; // next node goes below

    // Recursively traverse children
    if (typeof value === "object" && value !== null) {
      if (Array.isArray(value)) {
        value.forEach((item) => traverse(key, item, id, depth + 1));
      } else {
        Object.entries(value).forEach(([childKey, childVal]) =>
          traverse(childKey, childVal, id, depth + 1)
        );
      }
    }
  }

  traverse("root", jsonData);
  return { nodes, edges };
}

export default convertJsonToFlowNodes;
