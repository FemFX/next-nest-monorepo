import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateCounterpartyMutationRequest,
	CreateCounterpartyMutationResponse,
} from '../../../types/counterparties/CreateCounterparty';

/**
 * @summary Создать
 * @link /api/counterparties
 */
export async function createCounterparty(
	data: CreateCounterpartyMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateCounterpartyMutationResponse>> {
	const res = await client<
		CreateCounterpartyMutationResponse,
		CreateCounterpartyMutationRequest
	>({ method: 'post', url: '/api/counterparties', data, ...options });
	return res;
}
