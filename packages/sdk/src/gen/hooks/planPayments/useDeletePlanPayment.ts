import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeletePlanPaymentMutationResponse,
	DeletePlanPaymentPathParams,
} from '../../types/planPayments/DeletePlanPayment';

type DeletePlanPaymentClient = typeof client<
	DeletePlanPaymentMutationResponse,
	Error,
	never
>;
type DeletePlanPayment = {
	data: DeletePlanPaymentMutationResponse;
	error: Error;
	request: never;
	pathParams: DeletePlanPaymentPathParams;
	queryParams: never;
	headerParams: never;
	response: DeletePlanPaymentMutationResponse;
	client: {
		parameters: Partial<Parameters<DeletePlanPaymentClient>[0]>;
		return: Awaited<ReturnType<DeletePlanPaymentClient>>;
	};
};
/**
 * @description Удаление планового платежа.
 * @summary Удалить
 * @link /api/plan-payments/:id
 */
export function useDeletePlanPayment(
	options: {
		mutation?: UseMutationOptions<
			DeletePlanPayment['response'],
			DeletePlanPayment['error'],
			{
				id: DeletePlanPaymentPathParams['id'];
			}
		>;
		client?: DeletePlanPayment['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useDeletePlanPayment',
	);
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				DeletePlanPayment['data'],
				DeletePlanPayment['error'],
				DeletePlanPayment['request']
			>({
				method: 'delete',
				url: `/api/plan-payments/${id}`,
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
