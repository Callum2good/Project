import {Handle, Position} from "@xyflow/react";

function ProcessorNode({data}) {
	return (
		<div className="relative w-56 rounded-xl border border-orange-500 bg-gray-900 text-white shadow-lg">
			<Handle
				type="target"
				position={Position.Left}
				className="!h-3 !w-3 !border-2 !border-gray-900 !bg-blue-500"
			/>
			<div className="flex items-center justify-between border-b border-gray-700 p-3">
				<h3 className="font-semibold">{data.label}</h3>
				<span className="h-2.5 w-2.5 rounded-full bg-green-400" />
			</div>
			<div className="p-3">
				<p className="text-sm text-gray-400">{data.description}</p>
				<div className="mt-3 border-t border-gray-700 pt-2">
					<p className="text-xs text-gray-500">Output</p>
					<p className="text-sm font-medium text-orange-500">{data.output}</p>
				</div>
			</div>
			<Handle
				type="source"
				position={Position.Right}
				className="!h-3 !w-3 !border-2 !border-gray-900 !bg-green-500"
			/>
		</div>
	);
}

export default ProcessorNode;