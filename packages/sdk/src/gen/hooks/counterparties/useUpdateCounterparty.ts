import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateCounterpartyMutationRequest,
	UpdateCounterpartyMutationResponse,
	UpdateCounterpartyPathParams,
} from '../../types/counterparties/UpdateCounterparty';

type UpdateCounterpartyClient = typeof client<
	UpdateCounterpartyMutationResponse,
	Error,
	UpdateCounterpartyMutationRequest
>;
type UpdateCounterparty = {
	data: UpdateCounterpartyMutationResponse;
	error: Error;
	request: UpdateCounterpartyMutationRequest;
	pathParams: UpdateCounterpartyPathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateCounterpartyMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateCounterpartyClient>[0]>;
		return: Awaited<ReturnType<UpdateCounterpartyClient>>;
	};
};
/**
 * @summary Обновить
 * @link /api/counterparties/:id
 */
export function useUpdateCounterparty(
	options: {
		mutation?: UseMutationOptions<
			UpdateCounterparty['response'],
			UpdateCounterparty['error'],
			{
				id: UpdateCounterpartyPathParams['id'];
				data?: UpdateCounterparty['request'];
			}
		>;
		client?: UpdateCounterparty['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useUpdateCounterparty',
	);
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				UpdateCounterparty['data'],
				UpdateCounterparty['error'],
				UpdateCounterparty['request']
			>({
				method: 'patch',
				url: `/api/counterparties/${id}`,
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
