import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateWorkResourceMutationRequest,
	UpdateWorkResourceMutationResponse,
	UpdateWorkResourcePathParams,
} from '../../../types/workResources/UpdateWorkResource';

/**
 * @summary Обновить
 * @link /api/works/:workId/resources/:resourceId
 */
export async function updateWorkResource(
	resourceId: UpdateWorkResourcePathParams['resourceId'],
	workId: UpdateWorkResourcePathParams['workId'],
	data?: UpdateWorkResourceMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateWorkResourceMutationResponse>> {
	const res = await client<
		UpdateWorkResourceMutationResponse,
		UpdateWorkResourceMutationRequest
	>({
		method: 'patch',
		url: `/api/works/${workId}/resources/${resourceId}`,
		data,
		...options,
	});
	return res;
}
