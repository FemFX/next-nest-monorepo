import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateProjectMediaMutationRequest,
	UpdateProjectMediaMutationResponse,
	UpdateProjectMediaPathParams,
} from '../../types/projectMedia/UpdateProjectMedia';

type UpdateProjectMediaClient = typeof client<
	UpdateProjectMediaMutationResponse,
	Error,
	UpdateProjectMediaMutationRequest
>;
type UpdateProjectMedia = {
	data: UpdateProjectMediaMutationResponse;
	error: Error;
	request: UpdateProjectMediaMutationRequest;
	pathParams: UpdateProjectMediaPathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateProjectMediaMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateProjectMediaClient>[0]>;
		return: Awaited<ReturnType<UpdateProjectMediaClient>>;
	};
};
/**
 * @summary Обновить
 * @link /api/project-media-files/:id
 */
export function useUpdateProjectMedia(
	options: {
		mutation?: UseMutationOptions<
			UpdateProjectMedia['response'],
			UpdateProjectMedia['error'],
			{
				id: UpdateProjectMediaPathParams['id'];
				data?: UpdateProjectMedia['request'];
			}
		>;
		client?: UpdateProjectMedia['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useUpdateProjectMedia',
	);
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				UpdateProjectMedia['data'],
				UpdateProjectMedia['error'],
				UpdateProjectMedia['request']
			>({
				method: 'patch',
				url: `/api/project-media-files/${id}`,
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
