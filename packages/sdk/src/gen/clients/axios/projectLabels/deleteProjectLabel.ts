import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteProjectLabelMutationResponse,
	DeleteProjectLabelPathParams,
} from '../../../types/projectLabels/DeleteProjectLabel';

/**
 * @summary Удалить
 * @link /api/project-labels/:id
 */
export async function deleteProjectLabel(
	id: DeleteProjectLabelPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteProjectLabelMutationResponse>> {
	const res = await client<DeleteProjectLabelMutationResponse>({
		method: 'delete',
		url: `/api/project-labels/${id}`,
		...options,
	});
	return res;
}
