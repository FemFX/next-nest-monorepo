import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteUnitMeasureMutationResponse,
	DeleteUnitMeasurePathParams,
} from '../../types/unitMeasures/DeleteUnitMeasure';

type DeleteUnitMeasureClient = typeof client<
	DeleteUnitMeasureMutationResponse,
	Error,
	never
>;
type DeleteUnitMeasure = {
	data: DeleteUnitMeasureMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteUnitMeasurePathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteUnitMeasureMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteUnitMeasureClient>[0]>;
		return: Awaited<ReturnType<DeleteUnitMeasureClient>>;
	};
};
/**
 * @description Удаление единицы измерения.
 * @summary Удалить
 * @link /api/unit-measures/:id
 */
export function useDeleteUnitMeasure(
	options: {
		mutation?: UseMutationOptions<
			DeleteUnitMeasure['response'],
			DeleteUnitMeasure['error'],
			{
				id: DeleteUnitMeasurePathParams['id'];
			}
		>;
		client?: DeleteUnitMeasure['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useDeleteUnitMeasure',
	);
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				DeleteUnitMeasure['data'],
				DeleteUnitMeasure['error'],
				DeleteUnitMeasure['request']
			>({
				method: 'delete',
				url: `/api/unit-measures/${id}`,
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
