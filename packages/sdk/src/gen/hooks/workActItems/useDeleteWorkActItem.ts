import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteWorkActItemMutationResponse,
	DeleteWorkActItemPathParams,
} from '../../types/workActItems/DeleteWorkActItem';

type DeleteWorkActItemClient = typeof client<
	DeleteWorkActItemMutationResponse,
	Error,
	never
>;
type DeleteWorkActItem = {
	data: DeleteWorkActItemMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteWorkActItemPathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteWorkActItemMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteWorkActItemClient>[0]>;
		return: Awaited<ReturnType<DeleteWorkActItemClient>>;
	};
};
/**
 * @summary Удалить
 * @link /api/work-act-items/:id
 */
export function useDeleteWorkActItem(
	options: {
		mutation?: UseMutationOptions<
			DeleteWorkActItem['response'],
			DeleteWorkActItem['error'],
			{
				id: DeleteWorkActItemPathParams['id'];
			}
		>;
		client?: DeleteWorkActItem['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useDeleteWorkActItem',
	);
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				DeleteWorkActItem['data'],
				DeleteWorkActItem['error'],
				DeleteWorkActItem['request']
			>({
				method: 'delete',
				url: `/api/work-act-items/${id}`,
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
