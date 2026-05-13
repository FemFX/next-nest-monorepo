import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateProjectLabelMutationRequest,
	CreateProjectLabelMutationResponse,
} from '../../../types/projectLabels/CreateProjectLabel';

/**
 * @summary Создать
 * @link /api/project-labels
 */
export async function createProjectLabel(
	data: CreateProjectLabelMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateProjectLabelMutationResponse>> {
	const res = await client<
		CreateProjectLabelMutationResponse,
		CreateProjectLabelMutationRequest
	>({ method: 'post', url: '/api/project-labels', data, ...options });
	return res;
}
