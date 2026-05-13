import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type { RevokeAllSessionsMutationResponse } from '../../../types/sessions/RevokeAllSessions';

/**
 * @summary Отозвать все, кроме текущей
 * @link /api/sessions/revoke-all
 */
export async function revokeAllSessions(
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<RevokeAllSessionsMutationResponse>> {
	const res = await client<RevokeAllSessionsMutationResponse>({
		method: 'post',
		url: '/api/sessions/revoke-all',
		...options,
	});
	return res;
}
