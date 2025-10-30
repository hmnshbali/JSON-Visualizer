# 🧩 JSON Visualizer – React App

A visual JSON tree viewer built with **React**, **@xyflow/react (React Flow)**, and **Bootstrap**.  
It allows you to paste or edit JSON data, generate an interactive flow diagram, search nodes, and even download the visualization as an image.

---

## 🚀 Features

- **JSON to Visual Tree Conversion** – Converts any valid JSON object or array into an interactive flowchart.
- **Node Search** – Highlights matching nodes when searched.
- **Copy on Click** – Click any node to copy its JSON path.
- **Download as Image** – Export the generated tree as a PNG.
- **Responsive Layout** – Clean two-panel design using React Bootstrap.

---

## 🛠️ Tech Stack

- **React 18+**
- **React Flow (@xyflow/react)**
- **React Bootstrap**
- **dom-to-image-more** (for PNG export)
- **Custom JSON → Flow node converter**

---

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/json-visualizer.git
   cd json-visualizer

src/
│
├── components/
│   └── convertJsonToFlowNodes.js   # Converts JSON objects into nodes & edges for React Flow
│
├── App.js                          # Main component (UI + logic)
├── index.js                        # App entry point
└── styles.css                      # Optional styles
