import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	SynchronizeUnitPricesByProjectMutationResponse,
	SynchronizeUnitPricesByProjectPathParams,
} from '../../../types/projects/SynchronizeUnitPricesByProject';

/**
 * @summary Синхронизировать цены
 * @link /api/projects/:id/synchronize-unit-price
 */
export async function synchronizeUnitPricesByProject(
	id: SynchronizeUnitPricesByProjectPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<SynchronizeUnitPricesByProjectMutationResponse>> {
	const res = await client<SynchronizeUnitPricesByProjectMutationResponse>({
		method: 'post',
		url: `/api/projects/${id}/synchronize-unit-price`,
		...options,
	});
	return res;
}
