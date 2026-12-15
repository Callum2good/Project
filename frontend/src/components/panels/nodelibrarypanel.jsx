function NodeLibraryPanel({ onClose }) {
  return (
    <div className="absolute top-20 left-6 bottom-24 z-30 w-72 overflow-y-auto rounded-xl border border-gray-700 text-white shadow-xl">
      <div className="flex items-center justify-between border-b border-grey-700 p-4">
        <h2 className="font-semibold text-lg">Node Library</h2>
        <button onClick={onClose} className="rounded-md px-2 py-1 text-grey-400 hover:bg-grey-800 hover:text-white">
          X
        </button>
      </div>
      <div className="space-y-3 p-3">
        <div className="rounded-lg border border-grey-700 bg-grey-800 p-3">
          <h3 className="font-medium">Data Generator</h3>
          <p className="mt-1 text-sm text-grey-400">Produces raw data.</p>
          <span className="mt-2 block text-xs text-green-400">
            Produces: 10 data/s
          </span>
        </div>
      </div>
    </div>
  );
}

export default NodeLibraryPanel;