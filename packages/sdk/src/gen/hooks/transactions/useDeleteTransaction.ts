import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteTransactionMutationResponse,
	DeleteTransactionPathParams,
} from '../../types/transactions/DeleteTransaction';

type DeleteTransactionClient = typeof client<
	DeleteTransactionMutationResponse,
	Error,
	never
>;
type DeleteTransaction = {
	data: DeleteTransactionMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteTransactionPathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteTransactionMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteTransactionClient>[0]>;
		return: Awaited<ReturnType<DeleteTransactionClient>>;
	};
};
/**
 * @description Удаление финансовой операции.
 * @summary Удалить
 * @link /api/transactions/:id
 */
export function useDeleteTransaction(
	options: {
		mutation?: UseMutationOptions<
			DeleteTransaction['response'],
			DeleteTransaction['error'],
			{
				id: DeleteTransactionPathParams['id'];
			}
		>;
		client?: DeleteTransaction['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useDeleteTransaction',
	);
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				DeleteTransaction['data'],
				DeleteTransaction['error'],
				DeleteTransaction['request']
			>({
				method: 'delete',
				url: `/api/transactions/${id}`,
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
