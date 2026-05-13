import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	SynchronizeUnitPricesByProjectMutationResponse,
	SynchronizeUnitPricesByProjectPathParams,
} from '../../types/projects/SynchronizeUnitPricesByProject';

type SynchronizeUnitPricesByProjectClient = typeof client<
	SynchronizeUnitPricesByProjectMutationResponse,
	Error,
	never
>;
type SynchronizeUnitPricesByProject = {
	data: SynchronizeUnitPricesByProjectMutationResponse;
	error: Error;
	request: never;
	pathParams: SynchronizeUnitPricesByProjectPathParams;
	queryParams: never;
	headerParams: never;
	response: SynchronizeUnitPricesByProjectMutationResponse;
	client: {
		parameters: Partial<Parameters<SynchronizeUnitPricesByProjectClient>[0]>;
		return: Awaited<ReturnType<SynchronizeUnitPricesByProjectClient>>;
	};
};
/**
 * @summary Синхронизировать цены
 * @link /api/projects/:id/synchronize-unit-price
 */
export function useSynchronizeUnitPricesByProject(
	options: {
		mutation?: UseMutationOptions<
			SynchronizeUnitPricesByProject['response'],
			SynchronizeUnitPricesByProject['error'],
			{
				id: SynchronizeUnitPricesByProjectPathParams['id'];
			}
		>;
		client?: SynchronizeUnitPricesByProject['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useSynchronizeUnitPricesByProject',
	);
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				SynchronizeUnitPricesByProject['data'],
				SynchronizeUnitPricesByProject['error'],
				SynchronizeUnitPricesByProject['request']
			>({
				method: 'post',
				url: `/api/projects/${id}/synchronize-unit-price`,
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
