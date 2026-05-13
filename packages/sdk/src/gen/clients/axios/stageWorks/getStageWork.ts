import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetStageWorkPathParams,
	GetStageWorkQueryResponse,
} from '../../../types/stageWorks/GetStageWork';

/**
 * @summary Найти
 * @link /api/stages/:stageId/works/:workId
 */
export async function getStageWork(
	workId: GetStageWorkPathParams['workId'],
	stageId: GetStageWorkPathParams['stageId'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetStageWorkQueryResponse>> {
	const res = await client<GetStageWorkQueryResponse>({
		method: 'get',
		url: `/api/stages/${stageId}/works/${workId}`,
		...options,
	});
	return res;
}
