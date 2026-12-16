function NodeLibraryPanel({ onClose, nodeCounts, processorUnlocked, totalCreditsEarned }) {
  const processorUnlockRequirement = 100;
  const processorProgress = Math.min(
    (totalCreditsEarned / processorUnlockRequirement) * 100,
    100
  );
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
          draggable={processorUnlocked}
          onDragStart={(event) => {
            if (!processorUnlocked) return;

            event.dataTransfer.setData(
              "application/reactflow",
              "processor"
            );
            event.dataTransfer.effectAllowed = "move";
          }}
          className={`rounded-lg border p-3 ${
            processorUnlocked
              ? "border-gray-700 bg-gray-800 hover:cursor-pointer"
              : "border-gray-800 bg-gray-950 opacity-60 cursor-not-allowed"
          }`}
        >
          <div className="flex items-center justify-between">
            <h3 className="font-medium">Processor</h3>
            <span className="text-xs text-gray-400">
              {nodeCounts.processor} / 1
            </span>
          </div>

          <p className="mt-1 text-sm text-gray-400">
            Processes raw data into packets.
          </p>

          <span className="mt-2 block text-xs text-orange-400">
            Produces: Packets
          </span>

          {!processorUnlocked && (
            <div className="mt-3 border-t border-gray-700 pt-3">
              <div className="flex justify-between text-xs text-gray-400">
                <span>Unlock progress</span>
                <span>
                  £{Math.min(totalCreditsEarned, 100).toFixed(2)} / £100
                </span>
              </div>

              <div className="mt-2 h-2 overflow-hidden rounded-full bg-gray-700">
                <div
                  className="h-full rounded-full bg-blue-500 transition-all duration-300"
                  style={{ width: `${processorProgress}%` }}
                />
              </div>

              <p className="mt-2 text-xs text-red-400">
                Locked – Earn £100 in total Credits.
              </p>
            </div>
          )}

          {processorUnlocked && (
            <p className="mt-3 text-xs text-green-400">
              Unlocked – Available to place.
            </p>
          )}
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