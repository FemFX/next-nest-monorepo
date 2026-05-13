import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateCounterpartyContactMutationRequest,
	CreateCounterpartyContactMutationResponse,
	CreateCounterpartyContactPathParams,
} from '../../types/counterpartyContacts/CreateCounterpartyContact';

type CreateCounterpartyContactClient = typeof client<
	CreateCounterpartyContactMutationResponse,
	Error,
	CreateCounterpartyContactMutationRequest
>;
type CreateCounterpartyContact = {
	data: CreateCounterpartyContactMutationResponse;
	error: Error;
	request: CreateCounterpartyContactMutationRequest;
	pathParams: CreateCounterpartyContactPathParams;
	queryParams: never;
	headerParams: never;
	response: CreateCounterpartyContactMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateCounterpartyContactClient>[0]>;
		return: Awaited<ReturnType<CreateCounterpartyContactClient>>;
	};
};
/**
 * @summary Создать
 * @link /api/counterparties/:counterpartyId/contacts
 */
export function useCreateCounterpartyContact(
	options: {
		mutation?: UseMutationOptions<
			CreateCounterpartyContact['response'],
			CreateCounterpartyContact['error'],
			{
				counterpartyId: CreateCounterpartyContactPathParams['counterpartyId'];
				data: CreateCounterpartyContact['request'];
			}
		>;
		client?: CreateCounterpartyContact['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useCreateCounterpartyContact',
	);
	return useMutation({
		mutationFn: async ({ counterpartyId, data }) => {
			const res = await client<
				CreateCounterpartyContact['data'],
				CreateCounterpartyContact['error'],
				CreateCounterpartyContact['request']
			>({
				method: 'post',
				url: `/api/counterparties/${counterpartyId}/contacts`,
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
