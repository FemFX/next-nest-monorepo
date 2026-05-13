import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	SplitPlanPaymentMutationRequest,
	SplitPlanPaymentMutationResponse,
	SplitPlanPaymentPathParams,
} from '../../types/planPayments/SplitPlanPayment';

type SplitPlanPaymentClient = typeof client<
	SplitPlanPaymentMutationResponse,
	Error,
	SplitPlanPaymentMutationRequest
>;
type SplitPlanPayment = {
	data: SplitPlanPaymentMutationResponse;
	error: Error;
	request: SplitPlanPaymentMutationRequest;
	pathParams: SplitPlanPaymentPathParams;
	queryParams: never;
	headerParams: never;
	response: SplitPlanPaymentMutationResponse;
	client: {
		parameters: Partial<Parameters<SplitPlanPaymentClient>[0]>;
		return: Awaited<ReturnType<SplitPlanPaymentClient>>;
	};
};
/**
 * @description Разбить плановый платеж на несколько по идентификатору.
 * @summary Разбить
 * @link /api/plan-payments/:id/split
 */
export function useSplitPlanPayment(
	options: {
		mutation?: UseMutationOptions<
			SplitPlanPayment['response'],
			SplitPlanPayment['error'],
			{
				id: SplitPlanPaymentPathParams['id'];
				data?: SplitPlanPayment['request'];
			}
		>;
		client?: SplitPlanPayment['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useSplitPlanPayment',
	);
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				SplitPlanPayment['data'],
				SplitPlanPayment['error'],
				SplitPlanPayment['request']
			>({
				method: 'post',
				url: `/api/plan-payments/${id}/split`,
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
