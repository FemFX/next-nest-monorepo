import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateUnitMeasureMutationRequest,
	UpdateUnitMeasureMutationResponse,
	UpdateUnitMeasurePathParams,
} from '../../types/unitMeasures/UpdateUnitMeasure';

type UpdateUnitMeasureClient = typeof client<
	UpdateUnitMeasureMutationResponse,
	Error,
	UpdateUnitMeasureMutationRequest
>;
type UpdateUnitMeasure = {
	data: UpdateUnitMeasureMutationResponse;
	error: Error;
	request: UpdateUnitMeasureMutationRequest;
	pathParams: UpdateUnitMeasurePathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateUnitMeasureMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateUnitMeasureClient>[0]>;
		return: Awaited<ReturnType<UpdateUnitMeasureClient>>;
	};
};
/**
 * @description Обновление существующей единицы измерения.
 * @summary Обновить
 * @link /api/unit-measures/:id
 */
export function useUpdateUnitMeasure(
	options: {
		mutation?: UseMutationOptions<
			UpdateUnitMeasure['response'],
			UpdateUnitMeasure['error'],
			{
				id: UpdateUnitMeasurePathParams['id'];
				data?: UpdateUnitMeasure['request'];
			}
		>;
		client?: UpdateUnitMeasure['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useUpdateUnitMeasure',
	);
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				UpdateUnitMeasure['data'],
				UpdateUnitMeasure['error'],
				UpdateUnitMeasure['request']
			>({
				method: 'patch',
				url: `/api/unit-measures/${id}`,
				data,
				...clientOptions,
			});
			return res.data;
		},
		...mutationOptions,
		onSuccess: async (...args) => {
			const [argData, ...argsRest] = args;
			if (invalidationOnSuccess)
				await invalidationOnSuccess(argData, ...argsRest);
			if (mutationOptions?.onSuccess) mutationOptions.onSuccess(...args);
		},
	});
}
