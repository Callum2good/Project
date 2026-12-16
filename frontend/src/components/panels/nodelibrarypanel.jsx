function NodeLibraryPanel({ onClose, nodeCounts }) {
  return (
    <div className="absolute top-10 left-6 bottom-10 z-30 w-72 hide-scrollbar overflow-y-auto rounded-xl border border-gray-700 bg-gray-900 text-white shadow-xl">
      <div className="flex items-center justify-between border-b border-gray-700 p-4">
        <h2 className="font-semibold text-lg">Node Library</h2>
        <button onClick={onClose} className="rounded-md px-2 py-1 text-gray-400 hover:bg-gray-800 hover:text-white">
          X
        </button>
      </div>
      <div className="space-y-3 p-3">
        <div
          draggable
          onDragStart={(event) => {
            event.dataTransfer.setData(
              "application/reactflow",
              "generator"
            );
            event.dataTransfer.effectAllowed = "move";
          }}
          className="rounded-lg border border-gray-700 bg-gray-800 p-3 hover:cursor-pointer"
        >
          <h3 className="font-medium">Data Generator</h3>
          <span className="text-xs text-gray-400">
            {nodeCounts.generator} /1
          </span>
          <p className="mt-1 text-sm text-gray-400">Produces raw data.</p>
          <span className="mt-2 block text-xs text-blue-500">
            Produces: 10 data/s
          </span>
        </div>
        <div
          draggable
          onDragStart={(event) => {
            event.dataTransfer.setData(
              "application/reactflow",
              "processor"
            );
            event.dataTransfer.effectAllowed = "move";
          }}
          className="rounded-lg border border-gray-700 bg-gray-800 p-3 hover:cursor-pointer"
        >
          <h3 className="font-medium">Processor</h3>
          <span className="text-xs text-gray-400">
            {nodeCounts.processor} /1
          </span>
          <p className="mt-1 text-sm text-gray-400">Processes raw data into packets.</p>
          <span className="mt-2 block text-xs text-orange-400">
            Produces: Packets
          </span>
        </div>
        <div
          draggable
          onDragStart={(event) => {
            event.dataTransfer.setData(
              "application/reactflow",
              "exporter"
            );
            event.dataTransfer.effectAllowed = "move";
          }}
          className="rounded-lg border border-gray-700 bg-gray-800 p-3 hover:cursor-pointer"
        >
          <h3 className="font-medium">Exporter</h3>
          <span className="text-xs text-gray-400">
            {nodeCounts.exporter} /1
          </span>
          <p className="mt-1 text-sm text-gray-400">Exports data and its processed components into credits.</p>
          <span className="mt-2 block text-xs text-green-400">
            Produces: Credits
          </span>
        </div>
      </div>
    </div>
  );
}

export default NodeLibraryPanel;