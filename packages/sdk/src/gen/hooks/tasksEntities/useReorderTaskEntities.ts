import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	ReorderTaskEntitiesMutationRequest,
	ReorderTaskEntitiesMutationResponse,
	ReorderTaskEntitiesPathParams,
} from '../../types/tasksEntities/ReorderTaskEntities';

type ReorderTaskEntitiesClient = typeof client<
	ReorderTaskEntitiesMutationResponse,
	Error,
	ReorderTaskEntitiesMutationRequest
>;
type ReorderTaskEntities = {
	data: ReorderTaskEntitiesMutationResponse;
	error: Error;
	request: ReorderTaskEntitiesMutationRequest;
	pathParams: ReorderTaskEntitiesPathParams;
	queryParams: never;
	headerParams: never;
	response: ReorderTaskEntitiesMutationResponse;
	client: {
		parameters: Partial<Parameters<ReorderTaskEntitiesClient>[0]>;
		return: Awaited<ReturnType<ReorderTaskEntitiesClient>>;
	};
};
/**
 * @summary Сортировать
 * @link /api/task-relations/:entityType/:entityId/reorder
 */
export function useReorderTaskEntities(
	options: {
		mutation?: UseMutationOptions<
			ReorderTaskEntities['response'],
			ReorderTaskEntities['error'],
			{
				entityId: ReorderTaskEntitiesPathParams['entityId'];
				entityType: ReorderTaskEntitiesPathParams['entityType'];
				data?: ReorderTaskEntities['request'];
			}
		>;
		client?: ReorderTaskEntities['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useReorderTaskEntities',
	);
	return useMutation({
		mutationFn: async ({ entityId, entityType, data }) => {
			const res = await client<
				ReorderTaskEntities['data'],
				ReorderTaskEntities['error'],
				ReorderTaskEntities['request']
			>({
				method: 'post',
				url: `/api/task-relations/${entityType}/${entityId}/reorder`,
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
