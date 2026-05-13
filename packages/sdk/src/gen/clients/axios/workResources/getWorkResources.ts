import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetWorkResourcesPathParams,
	GetWorkResourcesQueryResponse,
} from '../../../types/workResources/GetWorkResources';

/**
 * @summary Список
 * @link /api/works/:workId/resources
 */
export async function getWorkResources(
	workId: GetWorkResourcesPathParams['workId'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetWorkResourcesQueryResponse>> {
	const res = await client<GetWorkResourcesQueryResponse>({
		method: 'get',
		url: `/api/works/${workId}/resources`,
		...options,
	});
	return res;
}
