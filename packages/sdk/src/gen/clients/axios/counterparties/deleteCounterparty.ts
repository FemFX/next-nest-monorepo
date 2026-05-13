import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteCounterpartyMutationResponse,
	DeleteCounterpartyPathParams,
} from '../../../types/counterparties/DeleteCounterparty';

/**
 * @summary Удалить
 * @link /api/counterparties/:id
 */
export async function deleteCounterparty(
	id: DeleteCounterpartyPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteCounterpartyMutationResponse>> {
	const res = await client<DeleteCounterpartyMutationResponse>({
		method: 'delete',
		url: `/api/counterparties/${id}`,
		...options,
	});
	return res;
}
