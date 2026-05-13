import { memo, useState } from 'react';

import type { ProjectStageEntity } from '@manage-easy/sdk/types';

import { useSortable } from '@dnd-kit/sortable';
import { EstimateEditorResourcesList } from '../resource-list';
import { EstimateEditorWorkHeader } from './work-header';

function EstimateEditorWork({
	stageIndex,
	workIndex,
	work,
	cursorPosition,
	projectId,
}: {
	work: NonNullable<ProjectStageEntity[]>[number]['works'][number];
	stageIndex: number;
	workIndex: number;
	projectId: number;
	cursorPosition: { x: number; y: number };
}) {
	// transition: {
	// 	duration: 500,
	// 	easing: "cubic-bezier(0.25, 1, 0.5, 1)",
	// }
	const {
		attributes,
		listeners,
		setNodeRef,
		transform,
		isDragging,
		transition,
	} = useSortable({ id: work.id, data: { item: work, type: 'work' } });

	const { x = 0, y = 0 } = transform || {};
	const style = {
		transform: isDragging
			? `translate3d(${x}px, ${y || cursorPosition.y}px, 0)`
			: `translate3d(${x}px, ${y}px, 0)`,
		transition:
			transition === 'transform 0ms linear'
				? 'transform 200ms ease'
				: transition,
		zIndex: isDragging ? 999999 : 2,
	};
	const [isOpen, setIsOpen] = useState(false);

	return (
		<div style={style} ref={setNodeRef} {...attributes} {...listeners}>
			<EstimateEditorWorkHeader
				projectId={projectId}
				isOpen={isOpen}
				stageIndex={stageIndex}
				work={work}
				workIndex={workIndex}
				onArrowClick={() => setIsOpen((prev) => !prev)}
			/>
			{isOpen && (
				<EstimateEditorResourcesList
					resources={work.resources}
					workId={work.id}
					workStatus={work.status}
					projectId={projectId}
				/>
			)}
		</div>
	);
}

const MemorizedEstimateEditorWork = memo(EstimateEditorWork);

export { MemorizedEstimateEditorWork as EstimateEditorWork };
