import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateProjectLabelMutationRequest,
	UpdateProjectLabelMutationResponse,
	UpdateProjectLabelPathParams,
} from '../../../types/projectLabels/UpdateProjectLabel';

/**
 * @summary Обновить
 * @link /api/project-labels/:id
 */
export async function updateProjectLabel(
	id: UpdateProjectLabelPathParams['id'],
	data?: UpdateProjectLabelMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateProjectLabelMutationResponse>> {
	const res = await client<
		UpdateProjectLabelMutationResponse,
		UpdateProjectLabelMutationRequest
	>({ method: 'patch', url: `/api/project-labels/${id}`, data, ...options });
	return res;
}
