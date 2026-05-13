import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateWorkResourceMutationRequest,
	UpdateWorkResourceMutationResponse,
	UpdateWorkResourcePathParams,
} from '../../types/workResources/UpdateWorkResource';

type UpdateWorkResourceClient = typeof client<
	UpdateWorkResourceMutationResponse,
	Error,
	UpdateWorkResourceMutationRequest
>;
type UpdateWorkResource = {
	data: UpdateWorkResourceMutationResponse;
	error: Error;
	request: UpdateWorkResourceMutationRequest;
	pathParams: UpdateWorkResourcePathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateWorkResourceMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateWorkResourceClient>[0]>;
		return: Awaited<ReturnType<UpdateWorkResourceClient>>;
	};
};
/**
 * @summary Обновить
 * @link /api/works/:workId/resources/:resourceId
 */
export function useUpdateWorkResource(
	options: {
		mutation?: UseMutationOptions<
			UpdateWorkResource['response'],
			UpdateWorkResource['error'],
			{
				resourceId: UpdateWorkResourcePathParams['resourceId'];
				workId: UpdateWorkResourcePathParams['workId'];
				data?: UpdateWorkResource['request'];
			}
		>;
		client?: UpdateWorkResource['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useUpdateWorkResource',
	);
	return useMutation({
		mutationFn: async ({ resourceId, workId, data }) => {
			const res = await client<
				UpdateWorkResource['data'],
				UpdateWorkResource['error'],
				UpdateWorkResource['request']
			>({
				method: 'patch',
				url: `/api/works/${workId}/resources/${resourceId}`,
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
