import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateGanttLinkMutationRequest,
	CreateGanttLinkMutationResponse,
} from '../../types/projects/CreateGanttLink';

type CreateGanttLinkClient = typeof client<
	CreateGanttLinkMutationResponse,
	Error,
	CreateGanttLinkMutationRequest
>;
type CreateGanttLink = {
	data: CreateGanttLinkMutationResponse;
	error: Error;
	request: CreateGanttLinkMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: CreateGanttLinkMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateGanttLinkClient>[0]>;
		return: Awaited<ReturnType<CreateGanttLinkClient>>;
	};
};
/**
 * @summary Создать связь
 * @link /api/gantt-links
 */
export function useCreateGanttLink(
	options: {
		mutation?: UseMutationOptions<
			CreateGanttLink['response'],
			CreateGanttLink['error'],
			{
				data: CreateGanttLink['request'];
			}
		>;
		client?: CreateGanttLink['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess =
		useInvalidationForMutation('useCreateGanttLink');
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				CreateGanttLink['data'],
				CreateGanttLink['error'],
				CreateGanttLink['request']
			>({
				method: 'post',
				url: '/api/gantt-links',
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
