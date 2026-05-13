import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateFinancialAccountMutationRequest,
	CreateFinancialAccountMutationResponse,
} from '../../types/financialAccounts/CreateFinancialAccount';

type CreateFinancialAccountClient = typeof client<
	CreateFinancialAccountMutationResponse,
	Error,
	CreateFinancialAccountMutationRequest
>;
type CreateFinancialAccount = {
	data: CreateFinancialAccountMutationResponse;
	error: Error;
	request: CreateFinancialAccountMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: CreateFinancialAccountMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateFinancialAccountClient>[0]>;
		return: Awaited<ReturnType<CreateFinancialAccountClient>>;
	};
};
/**
 * @summary Создать
 * @link /api/financial-accounts
 */
export function useCreateFinancialAccount(
	options: {
		mutation?: UseMutationOptions<
			CreateFinancialAccount['response'],
			CreateFinancialAccount['error'],
			{
				data: CreateFinancialAccount['request'];
			}
		>;
		client?: CreateFinancialAccount['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useCreateFinancialAccount',
	);
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				CreateFinancialAccount['data'],
				CreateFinancialAccount['error'],
				CreateFinancialAccount['request']
			>({
				method: 'post',
				url: '/api/financial-accounts',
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
