import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateCashFlowMutationRequest,
	CreateCashFlowMutationResponse,
} from '../../types/cashFlows/CreateCashFlow';

type CreateCashFlowClient = typeof client<
	CreateCashFlowMutationResponse,
	Error,
	CreateCashFlowMutationRequest
>;
type CreateCashFlow = {
	data: CreateCashFlowMutationResponse;
	error: Error;
	request: CreateCashFlowMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: CreateCashFlowMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateCashFlowClient>[0]>;
		return: Awaited<ReturnType<CreateCashFlowClient>>;
	};
};
/**
 * @description Создание нового записи о ДДС.
 * @summary Создать
 * @link /api/cash-flows
 */
export function useCreateCashFlow(
	options: {
		mutation?: UseMutationOptions<
			CreateCashFlow['response'],
			CreateCashFlow['error'],
			{
				data: CreateCashFlow['request'];
			}
		>;
		client?: CreateCashFlow['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useCreateCashFlow');
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				CreateCashFlow['data'],
				CreateCashFlow['error'],
				CreateCashFlow['request']
			>({
				method: 'post',
				url: '/api/cash-flows',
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
