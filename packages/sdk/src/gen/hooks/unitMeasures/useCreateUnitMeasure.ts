import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateUnitMeasureMutationRequest,
	CreateUnitMeasureMutationResponse,
} from '../../types/unitMeasures/CreateUnitMeasure';

type CreateUnitMeasureClient = typeof client<
	CreateUnitMeasureMutationResponse,
	Error,
	CreateUnitMeasureMutationRequest
>;
type CreateUnitMeasure = {
	data: CreateUnitMeasureMutationResponse;
	error: Error;
	request: CreateUnitMeasureMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: CreateUnitMeasureMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateUnitMeasureClient>[0]>;
		return: Awaited<ReturnType<CreateUnitMeasureClient>>;
	};
};
/**
 * @description Создание новой единицы измерения.
 * @summary Создать
 * @link /api/unit-measures
 */
export function useCreateUnitMeasure(
	options: {
		mutation?: UseMutationOptions<
			CreateUnitMeasure['response'],
			CreateUnitMeasure['error'],
			{
				data: CreateUnitMeasure['request'];
			}
		>;
		client?: CreateUnitMeasure['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useCreateUnitMeasure',
	);
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				CreateUnitMeasure['data'],
				CreateUnitMeasure['error'],
				CreateUnitMeasure['request']
			>({
				method: 'post',
				url: '/api/unit-measures',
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
