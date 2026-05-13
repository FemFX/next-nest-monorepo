import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateFinancialAccountMutationRequest,
	UpdateFinancialAccountMutationResponse,
	UpdateFinancialAccountPathParams,
} from '../../types/financialAccounts/UpdateFinancialAccount';

type UpdateFinancialAccountClient = typeof client<
	UpdateFinancialAccountMutationResponse,
	Error,
	UpdateFinancialAccountMutationRequest
>;
type UpdateFinancialAccount = {
	data: UpdateFinancialAccountMutationResponse;
	error: Error;
	request: UpdateFinancialAccountMutationRequest;
	pathParams: UpdateFinancialAccountPathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateFinancialAccountMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateFinancialAccountClient>[0]>;
		return: Awaited<ReturnType<UpdateFinancialAccountClient>>;
	};
};
/**
 * @summary Обновить
 * @link /api/financial-accounts/:id
 */
export function useUpdateFinancialAccount(
	options: {
		mutation?: UseMutationOptions<
			UpdateFinancialAccount['response'],
			UpdateFinancialAccount['error'],
			{
				id: UpdateFinancialAccountPathParams['id'];
				data?: UpdateFinancialAccount['request'];
			}
		>;
		client?: UpdateFinancialAccount['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useUpdateFinancialAccount',
	);
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				UpdateFinancialAccount['data'],
				UpdateFinancialAccount['error'],
				UpdateFinancialAccount['request']
			>({
				method: 'patch',
				url: `/api/financial-accounts/${id}`,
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
