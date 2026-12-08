import Workspace from "./components/workspace";
import ResourceBar from "./components/resourcebar";
import NavBar from "./components/navigationbar";
import {useState} from "react";
import GamePanel from "./components/gamepanel";

function App() {
  const [activeTab, setActiveTab] = useState(null);
  return (
    <main className="relative w-screen h-screen overflow-hidden bg-gray-950">
      <Workspace />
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
    </main>
  );
}

export default App;