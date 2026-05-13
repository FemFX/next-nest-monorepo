import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteWorkActMutationResponse,
	DeleteWorkActPathParams,
} from '../../types/workActs/DeleteWorkAct';

type DeleteWorkActClient = typeof client<
	DeleteWorkActMutationResponse,
	Error,
	never
>;
type DeleteWorkAct = {
	data: DeleteWorkActMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteWorkActPathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteWorkActMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteWorkActClient>[0]>;
		return: Awaited<ReturnType<DeleteWorkActClient>>;
	};
};
/**
 * @summary Удалить
 * @link /api/work-acts/:id
 */
export function useDeleteWorkAct(
	options: {
		mutation?: UseMutationOptions<
			DeleteWorkAct['response'],
			DeleteWorkAct['error'],
			{
				id: DeleteWorkActPathParams['id'];
			}
		>;
		client?: DeleteWorkAct['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useDeleteWorkAct');
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				DeleteWorkAct['data'],
				DeleteWorkAct['error'],
				DeleteWorkAct['request']
			>({
				method: 'delete',
				url: `/api/work-acts/${id}`,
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
