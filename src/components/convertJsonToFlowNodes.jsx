import React from "react";
import { OverlayTrigger, Tooltip } from "react-bootstrap";

export const getColor = (value) => {
  if (Array.isArray(value)) return "#22c55e"; // green for arrays
  if (typeof value === "object" && value !== null) return "#3b82f6"; // blue for objects
  return "#eab308"; // yellow for leaf values
};

function convertJsonToFlowNodes(jsonData) {
  let nodeId = 1;
  let currentRow = 0;
  const nodes = [];
  const edges = [];

  function traverse(key, value, parentId = null, depth = 0, path = key) {
    const id = `node-${nodeId++}`;
    const color = getColor(value);
    const isObject = typeof value === "object" && value !== null;

    // Tooltip text
    const tooltipText = isObject
      ? `Path: ${path}\nType: ${Array.isArray(value) ? "Array" : "Object"}`
      : `Path: ${path}\nValue: ${String(value)}`;

    // React-Bootstrap Tooltip component
    const tooltip = (
      <Tooltip id={`tooltip-${id}`} style={{ whiteSpace: "pre-line" }}>
        {tooltipText}
      </Tooltip>
    );

    nodes.push({
      id,
      type: parentId === null ? "input" : isObject ? "default" : "output",
      data: {
        label: (
          <OverlayTrigger placement="top" overlay={tooltip}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                cursor: "pointer",
                gap: "4px",
              }}
            >
              <strong>{key}</strong>
              {!isObject && (
                <span style={{ opacity: 0.9 }}> : {String(value)}</span>
              )}
            </div>
          </OverlayTrigger>
        ),path
      },
      position: { x: depth * 250, y: currentRow * 100 },
      style: {
        backgroundColor: color,
        color: "white",
        borderRadius: 8,
        padding: 8,
        fontSize: 16,
        fontWeight: "500",
      },
    });

    if (parentId) {
      edges.push({
        id: `edge-${parentId}-${id}`,
        source: parentId,
        target: id,
        animated: false,
      });
    }

    currentRow++;

    // Recursively handle child nodes
    if (isObject) {
      if (Array.isArray(value)) {
        value.forEach((item, i) =>
          traverse(`${key}[${i}]`, item, id, depth + 1, `${path}[${i}]`)
        );
      } else {
        Object.entries(value).forEach(([childKey, childVal]) =>
          traverse(childKey, childVal, id, depth + 1, `${path}.${childKey}`)
        );
      }
    }
  }

  traverse("root", jsonData);
  return { nodes, edges };
}
 export default convertJsonToFlowNodes;
