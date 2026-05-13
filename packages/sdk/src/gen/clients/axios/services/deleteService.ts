import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteServiceMutationResponse,
	DeleteServicePathParams,
} from '../../../types/services/DeleteService';

/**
 * @description Удаление сервиса.
 * @summary Удалить
 * @link /api/services/:id
 */
export async function deleteService(
	id: DeleteServicePathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteServiceMutationResponse>> {
	const res = await client<DeleteServiceMutationResponse>({
		method: 'delete',
		url: `/api/services/${id}`,
		...options,
	});
	return res;
}
