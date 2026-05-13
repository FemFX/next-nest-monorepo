import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateCounterpartyMutationRequest,
	UpdateCounterpartyMutationResponse,
	UpdateCounterpartyPathParams,
} from '../../../types/counterparties/UpdateCounterparty';

/**
 * @summary Обновить
 * @link /api/counterparties/:id
 */
export async function updateCounterparty(
	id: UpdateCounterpartyPathParams['id'],
	data?: UpdateCounterpartyMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateCounterpartyMutationResponse>> {
	const res = await client<
		UpdateCounterpartyMutationResponse,
		UpdateCounterpartyMutationRequest
	>({ method: 'patch', url: `/api/counterparties/${id}`, data, ...options });
	return res;
}
