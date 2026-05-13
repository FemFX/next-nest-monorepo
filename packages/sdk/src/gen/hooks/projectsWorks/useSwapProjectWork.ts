import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	SwapProjectWorkMutationRequest,
	SwapProjectWorkMutationResponse,
	SwapProjectWorkPathParams,
} from '../../types/projectsWorks/SwapProjectWork';

type SwapProjectWorkClient = typeof client<
	SwapProjectWorkMutationResponse,
	Error,
	SwapProjectWorkMutationRequest
>;
type SwapProjectWork = {
	data: SwapProjectWorkMutationResponse;
	error: Error;
	request: SwapProjectWorkMutationRequest;
	pathParams: SwapProjectWorkPathParams;
	queryParams: never;
	headerParams: never;
	response: SwapProjectWorkMutationResponse;
	client: {
		parameters: Partial<Parameters<SwapProjectWorkClient>[0]>;
		return: Awaited<ReturnType<SwapProjectWorkClient>>;
	};
};
/**
 * @summary Переставить
 * @link /api/project-stages/:stageId/works/:id/swap
 */
export function useSwapProjectWork(
	options: {
		mutation?: UseMutationOptions<
			SwapProjectWork['response'],
			SwapProjectWork['error'],
			{
				id: SwapProjectWorkPathParams['id'];
				stageId: SwapProjectWorkPathParams['stageId'];
				data: SwapProjectWork['request'];
			}
		>;
		client?: SwapProjectWork['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess =
		useInvalidationForMutation('useSwapProjectWork');
	return useMutation({
		mutationFn: async ({ id, stageId, data }) => {
			const res = await client<
				SwapProjectWork['data'],
				SwapProjectWork['error'],
				SwapProjectWork['request']
			>({
				method: 'post',
				url: `/api/project-stages/${stageId}/works/${id}/swap`,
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
