import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateContactSocialNetworkMutationRequest,
	CreateContactSocialNetworkMutationResponse,
	CreateContactSocialNetworkPathParams,
} from '../../types/contactSocialNetworks/CreateContactSocialNetwork';

type CreateContactSocialNetworkClient = typeof client<
	CreateContactSocialNetworkMutationResponse,
	Error,
	CreateContactSocialNetworkMutationRequest
>;
type CreateContactSocialNetwork = {
	data: CreateContactSocialNetworkMutationResponse;
	error: Error;
	request: CreateContactSocialNetworkMutationRequest;
	pathParams: CreateContactSocialNetworkPathParams;
	queryParams: never;
	headerParams: never;
	response: CreateContactSocialNetworkMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateContactSocialNetworkClient>[0]>;
		return: Awaited<ReturnType<CreateContactSocialNetworkClient>>;
	};
};
/**
 * @summary Создать
 * @link /api/contacts/:id/social-networks
 */
export function useCreateContactSocialNetwork(
	options: {
		mutation?: UseMutationOptions<
			CreateContactSocialNetwork['response'],
			CreateContactSocialNetwork['error'],
			{
				id: CreateContactSocialNetworkPathParams['id'];
				data: CreateContactSocialNetwork['request'];
			}
		>;
		client?: CreateContactSocialNetwork['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useCreateContactSocialNetwork',
	);
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				CreateContactSocialNetwork['data'],
				CreateContactSocialNetwork['error'],
				CreateContactSocialNetwork['request']
			>({
				method: 'post',
				url: `/api/contacts/${id}/social-networks`,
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
