import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetStageWorksPathParams,
	GetStageWorksQueryResponse,
} from '../../../types/stageWorks/GetStageWorks';

/**
 * @summary Список
 * @link /api/stages/:stageId/works
 */
export async function getStageWorks(
	stageId: GetStageWorksPathParams['stageId'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetStageWorksQueryResponse>> {
	const res = await client<GetStageWorksQueryResponse>({
		method: 'get',
		url: `/api/stages/${stageId}/works`,
		...options,
	});
	return res;
}
