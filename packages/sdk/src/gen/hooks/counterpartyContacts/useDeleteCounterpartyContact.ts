import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteCounterpartyContactMutationResponse,
	DeleteCounterpartyContactPathParams,
} from '../../types/counterpartyContacts/DeleteCounterpartyContact';

type DeleteCounterpartyContactClient = typeof client<
	DeleteCounterpartyContactMutationResponse,
	Error,
	never
>;
type DeleteCounterpartyContact = {
	data: DeleteCounterpartyContactMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteCounterpartyContactPathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteCounterpartyContactMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteCounterpartyContactClient>[0]>;
		return: Awaited<ReturnType<DeleteCounterpartyContactClient>>;
	};
};
/**
 * @summary Удалить
 * @link /api/counterparties/:counterpartyId/contacts/:contactId
 */
export function useDeleteCounterpartyContact(
	options: {
		mutation?: UseMutationOptions<
			DeleteCounterpartyContact['response'],
			DeleteCounterpartyContact['error'],
			{
				contactId: DeleteCounterpartyContactPathParams['contactId'];
				counterpartyId: DeleteCounterpartyContactPathParams['counterpartyId'];
			}
		>;
		client?: DeleteCounterpartyContact['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useDeleteCounterpartyContact',
	);
	return useMutation({
		mutationFn: async ({ contactId, counterpartyId }) => {
			const res = await client<
				DeleteCounterpartyContact['data'],
				DeleteCounterpartyContact['error'],
				DeleteCounterpartyContact['request']
			>({
				method: 'delete',
				url: `/api/counterparties/${counterpartyId}/contacts/${contactId}`,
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
