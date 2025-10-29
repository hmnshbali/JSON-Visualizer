
import React, { useState, useRef, useEffect } from "react";
import { Container, Form, Button } from "react-bootstrap";
import { ReactFlow, Background, Controls } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import convertJsonToFlowNodes from "./components/convertJsonToFlowNodes";
import domtoimage from "dom-to-image-more";

export default function App() {
  const [jsonInput, setJsonInput] = useState(`{
  "user": {
    "id": 1,
    "name": "John Doe",
    "address": {
      "city": "New York",
      "country": "USA"
    },
    "items": [
      {"name": "item1"},
      {"name": "item2"}
    ]
  }
}`);
  const [nodes, setNodes] = useState([]);
  console.log(nodes);
  
  const [edges, setEdges] = useState([]);
  const [search, setSearch] = useState("");
  const flowRef = useRef(null);

  const generateTree = () => {
    try {
      const jsonData = JSON.parse(jsonInput);
      const { nodes, edges } = convertJsonToFlowNodes(jsonData);
      setNodes(nodes);
      setEdges(edges);
    } catch (err) {
      alert("Invalid JSON");
    }
  };

  const downloadAsImage = () => {
    if (!flowRef.current || nodes.length === 0) return;
    const node = flowRef.current;
    node.style.background = "white";

    domtoimage
      .toPng(node)
      .then((dataUrl) => {
        const link = document.createElement("a");
        link.download = "json-tree.png";
        link.href = dataUrl;
        link.click();
      })
      .catch((error) => {
        console.error("Error generating image:", error);
      });
  };

  const handleNodeClick = (event, node) => {
    const path = node.data?.path || node.data?.name || node.id;
    if (!path) return;
    navigator.clipboard.writeText(path)
      .then(() => alert(`Copied path: ${path}`))
      .catch((err) => console.error("Failed to copy!", err));
  };

useEffect(() => {
  if (!nodes || nodes.length === 0) return;

  setNodes((nds) =>
    nds.map((n) => {
      const label = n.data?.label; // could be string or object

      // convert object to string if needed
      const labelStr = typeof label === "string" ? label : JSON.stringify(label);

const isMatch = search && n.data?.path === search;
       if (isMatch) {
        console.log('matched');
        
      }

      return {
        ...n,
        style: {
          ...n.style,
          backgroundColor: isMatch ? "#6b12dfff" : "#22c55e",
        },
      };
    })
  );
}, [search]);


  return (
    <Container fluid style={{ height: "100vh", padding: "0px" }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 2fr",
          gap: "0px",
          height: "100%",
        }}
      >
        {/* Left Panel */}
        <div style={{ display: "flex", flexDirection: "column", gap: "8px", padding: "8px", height: "100%" }}>
          <h4>Enter JSON Data</h4>
          <Form.Control
            as="textarea"
            value={jsonInput}
            onChange={(e) => setJsonInput(e.target.value)}
            style={{ flex: 1, resize: "vertical", minHeight: "200px" }}
          />

          <Form.Control
            type="text"
            placeholder="Search node..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="d-flex justify-content-end gap-2 mt-2">
            <Button variant="success" onClick={downloadAsImage}>Download as Image</Button>
            <Button variant="primary" onClick={generateTree}>Generate Tree</Button>
          </div>
        </div>

        {/* Right Panel */}
        <div style={{ width: "100%", height: "100%", border: "1px solid #ddd", borderRadius: 4 }} ref={flowRef}>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            fitView
            onNodeClick={handleNodeClick}
            style={{ width: "100%", height: "100%" }}
          >
            <Background variant="dots" gap={12} size={1} />
            <Controls />
          </ReactFlow>
        </div>
      </div>
    </Container>
  );
}

