import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateCounterpartyContactMutationRequest,
	UpdateCounterpartyContactMutationResponse,
	UpdateCounterpartyContactPathParams,
} from '../../types/counterpartyContacts/UpdateCounterpartyContact';

type UpdateCounterpartyContactClient = typeof client<
	UpdateCounterpartyContactMutationResponse,
	Error,
	UpdateCounterpartyContactMutationRequest
>;
type UpdateCounterpartyContact = {
	data: UpdateCounterpartyContactMutationResponse;
	error: Error;
	request: UpdateCounterpartyContactMutationRequest;
	pathParams: UpdateCounterpartyContactPathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateCounterpartyContactMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateCounterpartyContactClient>[0]>;
		return: Awaited<ReturnType<UpdateCounterpartyContactClient>>;
	};
};
/**
 * @summary Обновить
 * @link /api/counterparties/:counterpartyId/contacts/:contactId
 */
export function useUpdateCounterpartyContact(
	options: {
		mutation?: UseMutationOptions<
			UpdateCounterpartyContact['response'],
			UpdateCounterpartyContact['error'],
			{
				contactId: UpdateCounterpartyContactPathParams['contactId'];
				counterpartyId: UpdateCounterpartyContactPathParams['counterpartyId'];
				data?: UpdateCounterpartyContact['request'];
			}
		>;
		client?: UpdateCounterpartyContact['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useUpdateCounterpartyContact',
	);
	return useMutation({
		mutationFn: async ({ contactId, counterpartyId, data }) => {
			const res = await client<
				UpdateCounterpartyContact['data'],
				UpdateCounterpartyContact['error'],
				UpdateCounterpartyContact['request']
			>({
				method: 'patch',
				url: `/api/counterparties/${counterpartyId}/contacts/${contactId}`,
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
