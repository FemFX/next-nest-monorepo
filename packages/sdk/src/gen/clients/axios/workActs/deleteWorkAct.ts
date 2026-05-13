import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteWorkActMutationResponse,
	DeleteWorkActPathParams,
} from '../../../types/workActs/DeleteWorkAct';

/**
 * @summary Удалить
 * @link /api/work-acts/:id
 */
export async function deleteWorkAct(
	id: DeleteWorkActPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteWorkActMutationResponse>> {
	const res = await client<DeleteWorkActMutationResponse>({
		method: 'delete',
		url: `/api/work-acts/${id}`,
		...options,
	});
	return res;
}
