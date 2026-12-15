import { useCallback } from "react";

import {
  ReactFlow,
  ReactFlowProvider,
  Background,
  BackgroundVariant,
  useNodesState,
  useEdgesState,
  addEdge,
  useReactFlow
} from "@xyflow/react";

import GeneratorNode from "./nodes/generator";

const nodeTypes = {
  generator: GeneratorNode
};

function WorkspaceContent({ onNodeSelect }) {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const { screenToFlowPosition } = useReactFlow();
  const onConnect = useCallback((connection) => {
    if (connection.source === connection.target) {
      return;
    }
    setEdges((currentEdges) =>
      addEdge(connection, currentEdges)
    );
  }, [setEdges]);
  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  const onDrop = useCallback((event) => {
  event.preventDefault();

  const type = event.dataTransfer.getData("application/reactflow");
    if (!type) {
      return;
    }

    const position = screenToFlowPosition({
      x: event.clientX,
      y: event.clientY,
    });

    const newNode = {
      id: `${type}-${Date.now()}`,
      type,
      position,
      data: {
        label: "Data Generator",
        description: "Generates raw data.",
        output: "10 data/s",
      },
    };
    setNodes((currentNodes) => currentNodes.concat(newNode));
  }, [screenToFlowPosition, setNodes]);

  return (
    <div 
      className="absolute inset-0 bg-gray-950"
      onDrop={onDrop}
      onDragOver={onDragOver}
    >

      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={(event, node) => {
          onNodeSelect(node);
        }}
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

function Workspace ({onNodeSelect}) {
  return (
    <ReactFlowProvider>
      <WorkspaceContent onNodeSelect={onNodeSelect} />
    </ReactFlowProvider>
  );
}

export default Workspace;
