import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteGanttLinkMutationResponse,
	DeleteGanttLinkPathParams,
} from '../../types/projects/DeleteGanttLink';

type DeleteGanttLinkClient = typeof client<
	DeleteGanttLinkMutationResponse,
	Error,
	never
>;
type DeleteGanttLink = {
	data: DeleteGanttLinkMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteGanttLinkPathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteGanttLinkMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteGanttLinkClient>[0]>;
		return: Awaited<ReturnType<DeleteGanttLinkClient>>;
	};
};
/**
 * @summary Удалить связь
 * @link /api/gantt-links/:source/:target
 */
export function useDeleteGanttLink(
	options: {
		mutation?: UseMutationOptions<
			DeleteGanttLink['response'],
			DeleteGanttLink['error'],
			{
				target: DeleteGanttLinkPathParams['target'];
				source: DeleteGanttLinkPathParams['source'];
			}
		>;
		client?: DeleteGanttLink['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess =
		useInvalidationForMutation('useDeleteGanttLink');
	return useMutation({
		mutationFn: async ({ target, source }) => {
			const res = await client<
				DeleteGanttLink['data'],
				DeleteGanttLink['error'],
				DeleteGanttLink['request']
			>({
				method: 'delete',
				url: `/api/gantt-links/${source}/${target}`,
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
