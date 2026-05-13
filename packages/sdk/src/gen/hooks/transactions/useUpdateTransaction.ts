import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateTransactionMutationRequest,
	UpdateTransactionMutationResponse,
	UpdateTransactionPathParams,
} from '../../types/transactions/UpdateTransaction';

type UpdateTransactionClient = typeof client<
	UpdateTransactionMutationResponse,
	Error,
	UpdateTransactionMutationRequest
>;
type UpdateTransaction = {
	data: UpdateTransactionMutationResponse;
	error: Error;
	request: UpdateTransactionMutationRequest;
	pathParams: UpdateTransactionPathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateTransactionMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateTransactionClient>[0]>;
		return: Awaited<ReturnType<UpdateTransactionClient>>;
	};
};
/**
 * @description Обновление существующей финансовой операции.
 * @summary Обновить
 * @link /api/transactions/:id
 */
export function useUpdateTransaction(
	options: {
		mutation?: UseMutationOptions<
			UpdateTransaction['response'],
			UpdateTransaction['error'],
			{
				id: UpdateTransactionPathParams['id'];
				data?: UpdateTransaction['request'];
			}
		>;
		client?: UpdateTransaction['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useUpdateTransaction',
	);
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				UpdateTransaction['data'],
				UpdateTransaction['error'],
				UpdateTransaction['request']
			>({
				method: 'patch',
				url: `/api/transactions/${id}`,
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
