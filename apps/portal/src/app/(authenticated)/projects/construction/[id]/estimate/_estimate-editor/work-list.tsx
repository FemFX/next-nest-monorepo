import { SortableContext } from '@dnd-kit/sortable';
import type { ProjectWorkEntity } from '@manage-easy/sdk/types';
import { For } from '@manage-easy/ui';
import { EstimateEditorWorkAdder } from './work/work-add-button';
import { EstimateEditorWork } from './work/work-line';

export function EstimateEditorWorkList({
	works,
	stageId,
	stageIndex,
	projectId,
	cursorPosition,
}: {
	stageIndex: number;
	projectId: number;
	stageId: number;
	works: ProjectWorkEntity[];
	cursorPosition: { x: number; y: number };
}) {
	return (
		<SortableContext items={works}>
			<For each={works}>
				{(work, workIndex) => (
					<EstimateEditorWork
						key={work.id}
						projectId={projectId}
						stageIndex={stageIndex}
						work={work}
						workIndex={workIndex}
						cursorPosition={cursorPosition}
					/>
				)}
			</For>
			<EstimateEditorWorkAdder
				projectId={projectId}
				stageId={stageId}
				order={works.length}
			/>
		</SortableContext>
	);
}
