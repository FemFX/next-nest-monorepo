import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetStagePathParams,
	GetStageQueryResponse,
} from '../../../types/stages/GetStage';

/**
 * @summary Найти
 * @link /api/stages/:id
 */
export async function getStage(
	id: GetStagePathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetStageQueryResponse>> {
	const res = await client<GetStageQueryResponse>({
		method: 'get',
		url: `/api/stages/${id}`,
		...options,
	});
	return res;
}
