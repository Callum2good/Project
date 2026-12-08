import {ReactFlow, Background, BackgroundVariant} from "@xyflow/react";

function Workspace() {
  return (
    <div className="absolute inset-0 bg-gray-950">
      <ReactFlow
        nodes={[]}
        edges={[]}
        fitview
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