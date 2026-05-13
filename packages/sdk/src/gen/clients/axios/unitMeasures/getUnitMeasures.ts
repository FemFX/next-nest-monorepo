import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type { GetUnitMeasuresQueryResponse } from '../../../types/unitMeasures/GetUnitMeasures';

/**
 * @description Получение списка единиц измерения.
 * @summary Список
 * @link /api/unit-measures
 */
export async function getUnitMeasures(
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetUnitMeasuresQueryResponse>> {
	const res = await client<GetUnitMeasuresQueryResponse>({
		method: 'get',
		url: '/api/unit-measures',
		...options,
	});
	return res;
}
