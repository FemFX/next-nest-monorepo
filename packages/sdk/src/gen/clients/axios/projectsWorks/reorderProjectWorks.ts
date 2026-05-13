import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	ReorderProjectWorksMutationRequest,
	ReorderProjectWorksMutationResponse,
} from '../../../types/projectsWorks/ReorderProjectWorks';

/**
 * @summary Сортировать
 * @link /api/project-works/reorder/bulk
 */
export async function reorderProjectWorks(
	data?: ReorderProjectWorksMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<ReorderProjectWorksMutationResponse>> {
	const res = await client<
		ReorderProjectWorksMutationResponse,
		ReorderProjectWorksMutationRequest
	>({
		method: 'patch',
		url: '/api/project-works/reorder/bulk',
		data,
		...options,
	});
	return res;
}
