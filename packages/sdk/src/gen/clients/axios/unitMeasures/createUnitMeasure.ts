import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateUnitMeasureMutationRequest,
	CreateUnitMeasureMutationResponse,
} from '../../../types/unitMeasures/CreateUnitMeasure';

/**
 * @description Создание новой единицы измерения.
 * @summary Создать
 * @link /api/unit-measures
 */
export async function createUnitMeasure(
	data: CreateUnitMeasureMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateUnitMeasureMutationResponse>> {
	const res = await client<
		CreateUnitMeasureMutationResponse,
		CreateUnitMeasureMutationRequest
	>({ method: 'post', url: '/api/unit-measures', data, ...options });
	return res;
}
