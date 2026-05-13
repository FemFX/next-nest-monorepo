import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	RevokeSessionMutationResponse,
	RevokeSessionPathParams,
} from '../../../types/sessions/RevokeSession';

/**
 * @summary Отозвать сессию
 * @link /api/sessions/:id/revoke
 */
export async function revokeSession(
	id: RevokeSessionPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<RevokeSessionMutationResponse>> {
	const res = await client<RevokeSessionMutationResponse>({
		method: 'post',
		url: `/api/sessions/${id}/revoke`,
		...options,
	});
	return res;
}
