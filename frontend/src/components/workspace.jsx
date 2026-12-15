import { useCallback } from "react";

import {
  ReactFlow,
  Background,
  BackgroundVariant,
  useNodesState,
  useEdgesState,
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
    position: { x: 250, y: 200 },
    data: {
      label: "Data Generator",
      description: "Generates raw data.",
      output: "10 data/s"
    }
  }
];

function Workspace({ onNodeSelect }) {
  const [nodes, , onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const onConnect = useCallback((connection) => {
    if (connection.source === connection.target) {
      return;
    }
    setEdges((currentEdges) =>
      addEdge(connection, currentEdges)
    );
  }, [setEdges]);

  return (
    <div className="absolute inset-0 bg-gray-950">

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

export default Workspace;
