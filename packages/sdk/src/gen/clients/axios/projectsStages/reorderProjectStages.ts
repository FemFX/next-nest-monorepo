import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	ReorderProjectStagesMutationRequest,
	ReorderProjectStagesMutationResponse,
} from '../../../types/projectsStages/ReorderProjectStages';

/**
 * @summary Сортировать
 * @link /api/project-stages/reorder
 */
export async function reorderProjectStages(
	data?: ReorderProjectStagesMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<ReorderProjectStagesMutationResponse>> {
	const res = await client<
		ReorderProjectStagesMutationResponse,
		ReorderProjectStagesMutationRequest
	>({ method: 'patch', url: '/api/project-stages/reorder', data, ...options });
	return res;
}
