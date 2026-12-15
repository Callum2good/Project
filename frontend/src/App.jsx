import Workspace from "./components/workspace";
import ResourceBar from "./components/resourcebar";
import NavBar from "./components/navigationbar";
import {useState} from "react";
import GamePanel from "./components/gamepanel";
import NodeDetailsPanel from "./components/panels/nodepanel";

function App() {
  const [activeTab, setActiveTab] = useState(null);
  const [selectedNode, setSelectedNode] = useState(null);
  return (
    <main className="relative w-screen h-screen overflow-hidden bg-gray-950">
      <Workspace
        onNodeSelect={(node) => {
          setSelectedNode(node);
          setActiveTab(null);
        }}
      />
      <ResourceBar />
      <NavBar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      {activeTab &&
        <GamePanel
          activeTab={activeTab}
          onClose={() => setActiveTab(null)}
        />
      }
      <NodeDetailsPanel
        node={selectedNode}
        onClose={() => setSelectedNode(null)}
      />
    </main>
  );
}

export default App;