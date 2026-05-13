import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateUnitMeasureMutationRequest,
	UpdateUnitMeasureMutationResponse,
	UpdateUnitMeasurePathParams,
} from '../../../types/unitMeasures/UpdateUnitMeasure';

/**
 * @description Обновление существующей единицы измерения.
 * @summary Обновить
 * @link /api/unit-measures/:id
 */
export async function updateUnitMeasure(
	id: UpdateUnitMeasurePathParams['id'],
	data?: UpdateUnitMeasureMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateUnitMeasureMutationResponse>> {
	const res = await client<
		UpdateUnitMeasureMutationResponse,
		UpdateUnitMeasureMutationRequest
	>({ method: 'patch', url: `/api/unit-measures/${id}`, data, ...options });
	return res;
}
