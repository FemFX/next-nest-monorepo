import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateProjectContactsMutationRequest,
	CreateProjectContactsMutationResponse,
	CreateProjectContactsPathParams,
} from '../../types/projectContacts/CreateProjectContacts';

type CreateProjectContactsClient = typeof client<
	CreateProjectContactsMutationResponse,
	Error,
	CreateProjectContactsMutationRequest
>;
type CreateProjectContacts = {
	data: CreateProjectContactsMutationResponse;
	error: Error;
	request: CreateProjectContactsMutationRequest;
	pathParams: CreateProjectContactsPathParams;
	queryParams: never;
	headerParams: never;
	response: CreateProjectContactsMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateProjectContactsClient>[0]>;
		return: Awaited<ReturnType<CreateProjectContactsClient>>;
	};
};
/**
 * @summary Создать
 * @link /api/projects/:projectId/contacts
 */
export function useCreateProjectContacts(
	options: {
		mutation?: UseMutationOptions<
			CreateProjectContacts['response'],
			CreateProjectContacts['error'],
			{
				projectId: CreateProjectContactsPathParams['projectId'];
				data: CreateProjectContacts['request'];
			}
		>;
		client?: CreateProjectContacts['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useCreateProjectContacts',
	);
	return useMutation({
		mutationFn: async ({ projectId, data }) => {
			const res = await client<
				CreateProjectContacts['data'],
				CreateProjectContacts['error'],
				CreateProjectContacts['request']
			>({
				method: 'post',
				url: `/api/projects/${projectId}/contacts`,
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
