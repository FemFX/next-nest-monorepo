import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type { GetUnitMeasuresOptionsQueryResponse } from '../../../types/unitMeasures/GetUnitMeasuresOptions';

/**
 * @description Получение единиц измерения в формате ключ-значение (value-content).
 * @summary Список опций
 * @link /api/unit-measures/options
 */
export async function getUnitMeasuresOptions(
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetUnitMeasuresOptionsQueryResponse>> {
	const res = await client<GetUnitMeasuresOptionsQueryResponse>({
		method: 'get',
		url: '/api/unit-measures/options',
		...options,
	});
	return res;
}
