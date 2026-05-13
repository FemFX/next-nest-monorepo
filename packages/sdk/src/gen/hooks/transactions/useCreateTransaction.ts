import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateTransactionMutationRequest,
	CreateTransactionMutationResponse,
} from '../../types/transactions/CreateTransaction';

type CreateTransactionClient = typeof client<
	CreateTransactionMutationResponse,
	Error,
	CreateTransactionMutationRequest
>;
type CreateTransaction = {
	data: CreateTransactionMutationResponse;
	error: Error;
	request: CreateTransactionMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: CreateTransactionMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateTransactionClient>[0]>;
		return: Awaited<ReturnType<CreateTransactionClient>>;
	};
};
/**
 * @description Создание новой финансовой операции.
 * @summary Создать
 * @link /api/transactions
 */
export function useCreateTransaction(
	options: {
		mutation?: UseMutationOptions<
			CreateTransaction['response'],
			CreateTransaction['error'],
			{
				data: CreateTransaction['request'];
			}
		>;
		client?: CreateTransaction['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useCreateTransaction',
	);
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				CreateTransaction['data'],
				CreateTransaction['error'],
				CreateTransaction['request']
			>({
				method: 'post',
				url: '/api/transactions',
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
