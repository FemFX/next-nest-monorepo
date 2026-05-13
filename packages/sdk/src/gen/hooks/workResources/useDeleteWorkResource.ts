import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteWorkResourceMutationResponse,
	DeleteWorkResourcePathParams,
} from '../../types/workResources/DeleteWorkResource';

type DeleteWorkResourceClient = typeof client<
	DeleteWorkResourceMutationResponse,
	Error,
	never
>;
type DeleteWorkResource = {
	data: DeleteWorkResourceMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteWorkResourcePathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteWorkResourceMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteWorkResourceClient>[0]>;
		return: Awaited<ReturnType<DeleteWorkResourceClient>>;
	};
};
/**
 * @summary Удалить
 * @link /api/works/:workId/resources/:resourceId
 */
export function useDeleteWorkResource(
	options: {
		mutation?: UseMutationOptions<
			DeleteWorkResource['response'],
			DeleteWorkResource['error'],
			{
				resourceId: DeleteWorkResourcePathParams['resourceId'];
				workId: DeleteWorkResourcePathParams['workId'];
			}
		>;
		client?: DeleteWorkResource['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useDeleteWorkResource',
	);
	return useMutation({
		mutationFn: async ({ resourceId, workId }) => {
			const res = await client<
				DeleteWorkResource['data'],
				DeleteWorkResource['error'],
				DeleteWorkResource['request']
			>({
				method: 'delete',
				url: `/api/works/${workId}/resources/${resourceId}`,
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
