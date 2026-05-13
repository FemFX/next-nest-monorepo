import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	ReorderProjectsMutationRequest,
	ReorderProjectsMutationResponse,
} from '../../../types/projects/ReorderProjects';

/**
 * @summary Изменить порядок
 * @link /api/projects/reorder
 */
export async function reorderProjects(
	data?: ReorderProjectsMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<ReorderProjectsMutationResponse>> {
	const res = await client<
		ReorderProjectsMutationResponse,
		ReorderProjectsMutationRequest
	>({ method: 'post', url: '/api/projects/reorder', data, ...options });
	return res;
}
