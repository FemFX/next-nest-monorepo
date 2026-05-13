import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateGanttWorkMutationRequest,
	UpdateGanttWorkMutationResponse,
	UpdateGanttWorkPathParams,
} from '../../types/projects/UpdateGanttWork';

type UpdateGanttWorkClient = typeof client<
	UpdateGanttWorkMutationResponse,
	Error,
	UpdateGanttWorkMutationRequest
>;
type UpdateGanttWork = {
	data: UpdateGanttWorkMutationResponse;
	error: Error;
	request: UpdateGanttWorkMutationRequest;
	pathParams: UpdateGanttWorkPathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateGanttWorkMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateGanttWorkClient>[0]>;
		return: Awaited<ReturnType<UpdateGanttWorkClient>>;
	};
};
/**
 * @summary Обновить работу
 * @link /api/gantt-works/:id
 */
export function useUpdateGanttWork(
	options: {
		mutation?: UseMutationOptions<
			UpdateGanttWork['response'],
			UpdateGanttWork['error'],
			{
				id: UpdateGanttWorkPathParams['id'];
				data?: UpdateGanttWork['request'];
			}
		>;
		client?: UpdateGanttWork['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess =
		useInvalidationForMutation('useUpdateGanttWork');
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				UpdateGanttWork['data'],
				UpdateGanttWork['error'],
				UpdateGanttWork['request']
			>({
				method: 'patch',
				url: `/api/gantt-works/${id}`,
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
