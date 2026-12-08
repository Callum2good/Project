import Workspace from "./components/workspace";
import ResourceBar from "./components/resourcebar";
import NavBar from "./components/navigationbar";
import {useState} from "react";

function App() {
  const [activeTab, setActiveTab] = useState("Lab");
  return (
    <main className="relative w-screen h-screen overflow-hidden bg-gray-950">
      <Workspace />
      <ResourceBar />
      <NavBar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
    </main>
  );
}

export default App;