import Workspace from "./components/workspace";

function App() {
  return (
    <main className="relative w-screen h-screen overflow-hidden bg-gray-950">
      <Workspace />
      <div className="flex gap-3 absolute top-4 right-4 z-10">
        <div className="flex gap-3 rounded-lg bg-gray-900/80 border border-green-700 p-3 text-white">
          <span>£0.00</span>
        </div>
        <div className="flex gap-3 rounded-lg bg-gray-900/80 border border-blue-800 p-3 text-white">
          <span>0 RP</span>
        </div>
        <div className="flex gap-3 rounded-lg bg-gray-900/80 border border-yellow-400 p-3 text-white">
          <span>0 kW</span>
        </div>
      </div>
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10">
        <nav className="flex gap-6 rounded-xl bg-gray-900/90 border border-gray-700 px-6 py-3 text-white">
          <button>Lab</button>
          <button>Machines</button>
          <button>Research</button>
          <button>Statistics</button>
          <button>Settings</button>
        </nav>
      </div>
    </main>
  );
}

export default App;