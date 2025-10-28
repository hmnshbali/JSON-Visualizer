import React, { useState } from "react";
import { Container, Form, Button } from "react-bootstrap";
import { ReactFlow, Background, Controls } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import convertJsonToFlowNodes from "./components/convertJsonToFlowNodes";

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
  const [edges, setEdges] = useState([]);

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
        <div style={{ display: "flex", flexDirection: "column", gap: "8px", height: "100%" }}>
          <h2>Enter JSON Data</h2>
          <p className="d-none">Paste or type JSON data</p>
          <Form.Control
            as="textarea"
            value={jsonInput}
            onChange={(e) => setJsonInput(e.target.value)}
            style={{
              flex: 1,          
              resize: "vertical", 
              overflow: "auto",  
              minHeight: "200px",
            }}
          />
          <Button onClick={generateTree} className="mt-2">
            Generate Tree
          </Button>
        </div>


        {/* Right Panel */}
        <div style={{ width: "100%", height: "100%", border: "1px solid #ddd", borderRadius: 4 }}>
          <ReactFlow nodes={nodes} edges={edges} fitView style={{ width: "100%", height: "100%" }}>
            <Background variant="dots" gap={12} size={1} />
            <Controls />
          </ReactFlow>
        </div>
      </div>
    </Container>
  );
}
