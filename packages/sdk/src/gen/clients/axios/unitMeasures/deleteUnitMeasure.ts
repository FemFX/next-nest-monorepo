import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteUnitMeasureMutationResponse,
	DeleteUnitMeasurePathParams,
} from '../../../types/unitMeasures/DeleteUnitMeasure';

/**
 * @description Удаление единицы измерения.
 * @summary Удалить
 * @link /api/unit-measures/:id
 */
export async function deleteUnitMeasure(
	id: DeleteUnitMeasurePathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteUnitMeasureMutationResponse>> {
	const res = await client<DeleteUnitMeasureMutationResponse>({
		method: 'delete',
		url: `/api/unit-measures/${id}`,
		...options,
	});
	return res;
}
