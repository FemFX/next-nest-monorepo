import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteCounterpartyMutationResponse,
	DeleteCounterpartyPathParams,
} from '../../types/counterparties/DeleteCounterparty';

type DeleteCounterpartyClient = typeof client<
	DeleteCounterpartyMutationResponse,
	Error,
	never
>;
type DeleteCounterparty = {
	data: DeleteCounterpartyMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteCounterpartyPathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteCounterpartyMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteCounterpartyClient>[0]>;
		return: Awaited<ReturnType<DeleteCounterpartyClient>>;
	};
};
/**
 * @summary Удалить
 * @link /api/counterparties/:id
 */
export function useDeleteCounterparty(
	options: {
		mutation?: UseMutationOptions<
			DeleteCounterparty['response'],
			DeleteCounterparty['error'],
			{
				id: DeleteCounterpartyPathParams['id'];
			}
		>;
		client?: DeleteCounterparty['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useDeleteCounterparty',
	);
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				DeleteCounterparty['data'],
				DeleteCounterparty['error'],
				DeleteCounterparty['request']
			>({
				method: 'delete',
				url: `/api/counterparties/${id}`,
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
