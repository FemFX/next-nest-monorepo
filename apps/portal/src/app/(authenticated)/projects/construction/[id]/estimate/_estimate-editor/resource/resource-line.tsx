import { type ProjectResourceEntity } from '@manage-easy/sdk/types';
import { EstimateEditorResourceViewer } from './resource-viewer';

export function EstimateEditorResource({
	resource,
	projectId,
}: {
	projectId: number;
	resource: ProjectResourceEntity;
}) {
	return (
		<EstimateEditorResourceViewer projectId={projectId} resource={resource} />
	);
}
