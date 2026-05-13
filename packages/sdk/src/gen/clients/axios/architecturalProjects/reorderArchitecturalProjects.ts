import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	ReorderArchitecturalProjectsMutationRequest,
	ReorderArchitecturalProjectsMutationResponse,
} from '../../../types/architecturalProjects/ReorderArchitecturalProjects';

/**
 * @summary Изменить порядок
 * @link /api/architectural-projects/reorder
 */
export async function reorderArchitecturalProjects(
	data?: ReorderArchitecturalProjectsMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<ReorderArchitecturalProjectsMutationResponse>> {
	const res = await client<
		ReorderArchitecturalProjectsMutationResponse,
		ReorderArchitecturalProjectsMutationRequest
	>({
		method: 'post',
		url: '/api/architectural-projects/reorder',
		data,
		...options,
	});
	return res;
}
