import Workspace from "./components/workspace";
import ResourceBar from "./components/resourcebar";
import NavBar from "./components/navigationbar";
import {useState} from "react";
import GamePanel from "./components/gamepanel";
import NodeDetailsPanel from "./components/panels/nodepanel";
import NodeLibraryPanel from "./components/panels/nodelibrarypanel";

function App() {
  const [activeTab, setActiveTab] = useState(null);
  const [selectedNode, setSelectedNode] = useState(null);
  const [credits, setCredits] = useState(0);
  const [totalCreditsEarned, setTotalCreditsEarned] = useState(0);
  const processorUnlockRequirement = 100;
  const processorUnlocked =
    totalCreditsEarned >= processorUnlockRequirement;
  const handleNodeSold = (node) => {
    const purchasePrice = node.data.purchasePrice ?? 0;
    const refund = purchasePrice * 0.5;

    setCredits((currentCredits) => currentCredits + refund);

    setSelectedNode(null);
  };
  const [nodeCounts, setNodeCounts] = useState({
    generator: 0,
    processor: 0,
    exporter: 0,
  })
  return (
    <main className="relative w-screen h-screen overflow-hidden bg-gray-950">
      <Workspace
        onNodeSelect={(node) => {
          setSelectedNode(node);
          setActiveTab(null);
        }}
        onNodeCountsChange={setNodeCounts}
        onNodeSold={handleNodeSold}
        credits={credits}
        processorUnlocked={processorUnlocked}
        totalCreditsEarned={totalCreditsEarned}
      />
      <ResourceBar credits={credits} />
      <NavBar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      {activeTab && activeTab !== "Nodes" && (
        <GamePanel
          activeTab={activeTab}
          onClose={() => setActiveTab(null)}
        />
      )}
      {activeTab === "Nodes" && (
        <NodeLibraryPanel
          onClose={() => setActiveTab(null)}
          nodeCounts={nodeCounts}
          processorUnlocked={processorUnlocked}
          totalCreditsEarned={totalCreditsEarned}
        />
      )}
      <NodeDetailsPanel
        node={selectedNode}
        onClose={() => setSelectedNode(null)}
      />
    </main>
  );
}

export default App;