import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteWorkResourceMutationResponse,
	DeleteWorkResourcePathParams,
} from '../../../types/workResources/DeleteWorkResource';

/**
 * @summary Удалить
 * @link /api/works/:workId/resources/:resourceId
 */
export async function deleteWorkResource(
	resourceId: DeleteWorkResourcePathParams['resourceId'],
	workId: DeleteWorkResourcePathParams['workId'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteWorkResourceMutationResponse>> {
	const res = await client<DeleteWorkResourceMutationResponse>({
		method: 'delete',
		url: `/api/works/${workId}/resources/${resourceId}`,
		...options,
	});
	return res;
}
