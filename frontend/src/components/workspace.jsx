import { useCallback, useEffect, useState } from "react";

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
import ProcessorNode from "./nodes/processor";
import ExporterNode from "./nodes/exporter";

const nodeTypes = {
  generator: GeneratorNode,
  processor: ProcessorNode,
  exporter: ExporterNode
};

function WorkspaceContent({ onNodeSelect, onNodeCountsChange, onNodeSold, credits }) {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const sellNode = useCallback((nodeId) => {
  const nodeToSell = nodes.find((node) => node.id === nodeId);
    if (!nodeToSell) return;
    onNodeSold(nodeToSell);
    setNodes((currentNodes) =>
      currentNodes.filter((node) => node.id !== nodeId)
    );
    setEdges((currentEdges) =>
      currentEdges.filter(
        (edge) => edge.source !== nodeId && edge.target !== nodeId
      )
    );
  }, [nodes, onNodeSold, setNodes, setEdges]);
  const [notification, setNotification] = useState(null);
  const generatorCount = nodes.filter(
    (node) => node.type === "generator"
  ).length;

  const processorCount = nodes.filter(
    (node) => node.type === "processor"
  ).length;

  const exporterCount = nodes.filter(
    (node) => node.type === "exporter"
  ).length;
  useEffect(() => {
    onNodeCountsChange({
      generator: generatorCount,
      processor: processorCount,
      exporter: exporterCount
    });
  }, [
    generatorCount,
    processorCount,
    exporterCount,
    onNodeCountsChange
  ]);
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
    const nodeCount = nodes.filter (
      (node) => node.type === type
    ).length;
    if (nodeCount >= 1) {
      setNotification("You can only have 1 Data Generator.");
      return;
    }
    const purchasePrice = 0;
    if (credits < purchasePrice) {
      setNotification("You don't have enough Credits to purchase this node.");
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
        label: type === "generator"
          ? "Data Generator"
          : "Processor",

        description: type === "generator"
          ? "Generates raw data."
          : "Converts raw data into packets.",

        output: type === "generator"
          ? "10 data/s"
          : "Packets.",

        purchasePrice: 0,
      },
    };
    setNodes((currentNodes) => currentNodes.concat(newNode));
  }, [screenToFlowPosition, setNodes, nodes]);

  useEffect(() => {
    if (!notification) {
      return;
    }

    const timer = setTimeout(() => {
      setNotification(null);
    }, 3000);

    return () => clearTimeout(timer);
  }, [notification]);

  return (
    <div 
      className="absolute inset-0 bg-gray-950"
      onDrop={onDrop}
      onDragOver={onDragOver}
    >
      {notification && (
        <div className="absolute bottom-24 right-6 z-50 rounded-lg border border-red-800 bg-red-950 px-4 py-3 text-sm text-red-200 shadow-xl">
          <div className="flex items-center gap-2">
            <span className="font-semibold">Node limit reached</span>
          </div>
          <p className="mt-1">{notification}</p>
        </div>
      )}

      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        defaultViewport={{ x: 0, y: 0, zoom: 0.8 }}
        onNodeClick={(event, node) => {
          onNodeSelect({
            ...node,
            sell: () => sellNode(node.id)
          });
        }}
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

function Workspace({ onNodeSelect, onNodeCountsChange, onNodeSold, credits }) {
  return (
    <ReactFlowProvider>
      <WorkspaceContent
        onNodeSelect={onNodeSelect}
        onNodeCountsChange={onNodeCountsChange}
        onNodeSold={onNodeSold}
        credits={credits}
      />
    </ReactFlowProvider>
  );
}

export default Workspace;
