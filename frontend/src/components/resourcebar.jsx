function ResourceBar({credits}) {
    return (
        <div className="flex gap-3 absolute top-4 right-4 z-10">
        <div className="flex gap-3 rounded-lg bg-gray-900/80 border border-green-700 p-3 text-white">
          <span>£{credits.toFixed(2)}</span>
        </div>
        <div className="flex gap-3 rounded-lg bg-gray-900/80 border border-blue-800 p-3 text-white">
          <span>0 RP</span>
        </div>
      </div>
    );
}

export default ResourceBar