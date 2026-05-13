import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetWorkResourcePathParams,
	GetWorkResourceQueryResponse,
} from '../../../types/workResources/GetWorkResource';

/**
 * @summary Найти
 * @link /api/works/:workId/resources/:resourceId
 */
export async function getWorkResource(
	resourceId: GetWorkResourcePathParams['resourceId'],
	workId: GetWorkResourcePathParams['workId'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetWorkResourceQueryResponse>> {
	const res = await client<GetWorkResourceQueryResponse>({
		method: 'get',
		url: `/api/works/${workId}/resources/${resourceId}`,
		...options,
	});
	return res;
}
