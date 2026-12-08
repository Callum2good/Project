import {useCallback, useState} from "react";

import {
  ReactFlow,
  Background,
  BackgroundVariant,
  applyNodeChanges,
  addEdge
} from "@xyflow/react";

import GeneratorNode from "./nodes/generator";

const nodeTypes = {
  generator: GeneratorNode
};

const initialNodes = [
  {
    id: "generator-1",
    type: "generator",
    position: {x: 250, y: 200},
    data: {
      label: "Data Generator",
      description: "Generates raw data.",
      output: "10 data/s"
    }
  }
];

function Workspace () {
  const [nodes, setNodes] = useState(initialNodes);
  const [edges, setEdges] = useState([]);
  
  const onNodesChange = useCallback((changes) => {
    setNodes((currentNodes) =>
        applyNodeChanges(changes, currentNodes)
    );
  },[]);
  
  const onEdgesChange = useCallback((changes) => {
    setEdges((currentEdges) =>
        applyEdgeChanges(changes, currentEdges)
    );
  },[]);

  const onConnect = useCallback((connection) => {
    setEdges((currentEdges) => 
      addEdge(connection, currentEdges)
    );
  },[]);

  return (
    <div className="absolute inset-0 bg-gray-950">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        fitView
      >
      <Background
        variant={BackgroundVariant.Dots}
        gap={24}
        size={1}
        color="#374151"
      />
      </ReactFlow>
    </div>
  );
}

export default Workspace