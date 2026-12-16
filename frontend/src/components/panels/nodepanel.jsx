function NodeDetailsPanel({ node, onClose }) {
  if (!node) return null;

  return (
		<div className="absolute top-24 right-6 bottom-24 z-30 w-72 overflow-y-auto hide-scrollbar rounded-xl border border-gray-700 bg-gray-900 text-white shadow-xl">
			<div className="flex items-center justify-between border-b border-gray-700 p-4">
				<h2 className="font-semibold">
					{node.data.label}
				</h2>
				<button
					onClick={onClose}
					className="rounded-md px-2 py-1 text-gray-400 hover:bg-gray-800 hover:text-white"
				>
					✕
				</button>
			</div>
			<div className="space-y-5 p-4">
				<section>
					<h3 className="text-sm font-semibold text-gray-300">
						Description
					</h3>
					<p className="mt-1 text-sm text-gray-400">
						{node.data.description}
					</p>
				</section>
				<section>
					<h3 className="text-sm font-semibold text-gray-300">
						Production
					</h3>
					<p className="mt-1 text-lg font-bold text-green-400">
						{node.data.output}
					</p>
				</section>
				<section>
					<h3 className="text-sm font-semibold text-gray-300">
						Upgrades
					</h3>
					<p className="mt-1 text-sm text-gray-500">
						Upgrades will be implemented later.
					</p>
				</section>
				<section className="border-t border-gray-700 pt-4">
					<h3 className="text-sm font-semibold text-red-400">
						Sell Node
					</h3>

					<p className="mt-1 text-sm text-gray-400">
						Sell this node and receive 50% of its original purchase price.
					</p>
					<button
						onClick={node.sell}
						className="mt-3 w-full rounded-lg border border-red-800 bg-red-950 px-3 py-2 text-sm font-medium text-red-300 hover:bg-red-900 hover:cursor-pointer"
					>
						Sell Node
					</button>
				</section>
			</div>
		</div>
	);
}

export default NodeDetailsPanel;