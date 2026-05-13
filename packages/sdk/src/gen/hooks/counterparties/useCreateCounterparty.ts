import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateCounterpartyMutationRequest,
	CreateCounterpartyMutationResponse,
} from '../../types/counterparties/CreateCounterparty';

type CreateCounterpartyClient = typeof client<
	CreateCounterpartyMutationResponse,
	Error,
	CreateCounterpartyMutationRequest
>;
type CreateCounterparty = {
	data: CreateCounterpartyMutationResponse;
	error: Error;
	request: CreateCounterpartyMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: CreateCounterpartyMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateCounterpartyClient>[0]>;
		return: Awaited<ReturnType<CreateCounterpartyClient>>;
	};
};
/**
 * @summary Создать
 * @link /api/counterparties
 */
export function useCreateCounterparty(
	options: {
		mutation?: UseMutationOptions<
			CreateCounterparty['response'],
			CreateCounterparty['error'],
			{
				data: CreateCounterparty['request'];
			}
		>;
		client?: CreateCounterparty['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useCreateCounterparty',
	);
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				CreateCounterparty['data'],
				CreateCounterparty['error'],
				CreateCounterparty['request']
			>({
				method: 'post',
				url: '/api/counterparties',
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
