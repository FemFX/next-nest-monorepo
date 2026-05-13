import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetUnitMeasurePathParams,
	GetUnitMeasureQueryResponse,
} from '../../../types/unitMeasures/GetUnitMeasure';

/**
 * @description Поиск конкретной единицы измерения по идентификатору.
 * @summary Найти
 * @link /api/unit-measures/:id
 */
export async function getUnitMeasure(
	id: GetUnitMeasurePathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetUnitMeasureQueryResponse>> {
	const res = await client<GetUnitMeasureQueryResponse>({
		method: 'get',
		url: `/api/unit-measures/${id}`,
		...options,
	});
	return res;
}
