function NavBar({ activeTab, setActiveTab }) {
    const tabs = [
      "Nodes",
      "Research",
      "Statistics",
      "Settings"
    ];
    return (
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10">
        <nav className="flex gap-6 rounded-xl bg-gray-900/90 border border-gray-700 px-6 py-3 text-white">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() =>
              setActiveTab(activeTab === tab ? null : tab)
              }
              className={`
                transition-colors
                ${activeTab === tab
                  ? "text-blue-400 font-bold cursor-pointer"
                  : "text-gray-400 hover:text-white cursor-pointer"
                }
              `}
            >
            {tab}
            </button>
          ))}
        </nav>
      </div>
    );
}

export default NavBar