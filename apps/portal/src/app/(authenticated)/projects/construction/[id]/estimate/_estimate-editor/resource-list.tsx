import type { ProjectResourceEntity } from '@manage-easy/sdk/types';

import { For } from '@manage-easy/ui';
import { EstimateEditorResourceAdder } from './resource/resource-add-button';
import { EstimateEditorResource } from './resource/resource-line';

export function EstimateEditorResourcesList({
	workId,
	projectId,
	resources,
}: {
	workId: number;
	projectId: number;
	resources: ProjectResourceEntity[];
}) {
	return (
		<div className="relative select-none bg-[rgba(98,125,139,0.05)]">
			<For each={resources}>
				{(resource) => (
					<EstimateEditorResource
						key={resource.id}
						resource={resource}
						projectId={projectId}
					/>
				)}
			</For>
			<EstimateEditorResourceAdder projectId={projectId} workId={workId} />
		</div>
	);
}
