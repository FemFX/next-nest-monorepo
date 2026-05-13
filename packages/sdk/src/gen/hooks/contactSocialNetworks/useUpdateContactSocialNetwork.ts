import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateContactSocialNetworkMutationRequest,
	UpdateContactSocialNetworkMutationResponse,
	UpdateContactSocialNetworkPathParams,
} from '../../types/contactSocialNetworks/UpdateContactSocialNetwork';

type UpdateContactSocialNetworkClient = typeof client<
	UpdateContactSocialNetworkMutationResponse,
	Error,
	UpdateContactSocialNetworkMutationRequest
>;
type UpdateContactSocialNetwork = {
	data: UpdateContactSocialNetworkMutationResponse;
	error: Error;
	request: UpdateContactSocialNetworkMutationRequest;
	pathParams: UpdateContactSocialNetworkPathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateContactSocialNetworkMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateContactSocialNetworkClient>[0]>;
		return: Awaited<ReturnType<UpdateContactSocialNetworkClient>>;
	};
};
/**
 * @summary Обновить
 * @link /api/contact-social-networks/:id
 */
export function useUpdateContactSocialNetwork(
	options: {
		mutation?: UseMutationOptions<
			UpdateContactSocialNetwork['response'],
			UpdateContactSocialNetwork['error'],
			{
				id: UpdateContactSocialNetworkPathParams['id'];
				data?: UpdateContactSocialNetwork['request'];
			}
		>;
		client?: UpdateContactSocialNetwork['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useUpdateContactSocialNetwork',
	);
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				UpdateContactSocialNetwork['data'],
				UpdateContactSocialNetwork['error'],
				UpdateContactSocialNetwork['request']
			>({
				method: 'patch',
				url: `/api/contact-social-networks/${id}`,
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
