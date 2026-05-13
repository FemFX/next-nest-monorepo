import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteFinancialAccountMutationResponse,
	DeleteFinancialAccountPathParams,
} from '../../types/financialAccounts/DeleteFinancialAccount';

type DeleteFinancialAccountClient = typeof client<
	DeleteFinancialAccountMutationResponse,
	Error,
	never
>;
type DeleteFinancialAccount = {
	data: DeleteFinancialAccountMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteFinancialAccountPathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteFinancialAccountMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteFinancialAccountClient>[0]>;
		return: Awaited<ReturnType<DeleteFinancialAccountClient>>;
	};
};
/**
 * @summary Удалить
 * @link /api/financial-accounts/:id
 */
export function useDeleteFinancialAccount(
	options: {
		mutation?: UseMutationOptions<
			DeleteFinancialAccount['response'],
			DeleteFinancialAccount['error'],
			{
				id: DeleteFinancialAccountPathParams['id'];
			}
		>;
		client?: DeleteFinancialAccount['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useDeleteFinancialAccount',
	);
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				DeleteFinancialAccount['data'],
				DeleteFinancialAccount['error'],
				DeleteFinancialAccount['request']
			>({
				method: 'delete',
				url: `/api/financial-accounts/${id}`,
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
