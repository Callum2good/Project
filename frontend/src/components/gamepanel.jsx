import ResearchPanel from "./panels/researchpanel";
import StatisticsPanel from "./panels/statisticspanel";
import SettingsPanel from ".panels/settingspanel";

function GamePanel ({activeTab, onClose}) {
  return (
    <div className="absolute top-20 left-1/2 -translate-x-1/2 bottom-24 z-20 w-200 rounded-xl border border-gray-700 bg-gray-900/95 text-white shadow-xl">
			<div className="flex items-center justify-between border-b border-gray-700 p-4">
				<h2 className="text-lg font-bold">
					{activeTab}
				</h2>
				<button onClick={onClose} className="text-gray-400 hover:text-white">
					X
				</button>
			</div>
			<div className="p-4">
				{activeTab === "Nodes" && (
					<div>
						<h3 className="font-semibold">Node Management</h3>
						<p className="text-gray-400 text-sm mt-2">Manage and configure your nodes.</p>
					</div>
				)}
				{activeTab === "Research" && <ResearchPanel />}
				{activeTab === "Statistics" && <StatisticsPanel />}
				{activeTab === "Settings" && <SettingsPanel />}
			</div>
		</div>
	);
}

export default GamePanel