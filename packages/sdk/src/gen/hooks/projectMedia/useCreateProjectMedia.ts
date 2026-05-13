import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateProjectMediaMutationRequest,
	CreateProjectMediaMutationResponse,
	CreateProjectMediaPathParams,
} from '../../types/projectMedia/CreateProjectMedia';

type CreateProjectMediaClient = typeof client<
	CreateProjectMediaMutationResponse,
	Error,
	CreateProjectMediaMutationRequest
>;
type CreateProjectMedia = {
	data: CreateProjectMediaMutationResponse;
	error: Error;
	request: CreateProjectMediaMutationRequest;
	pathParams: CreateProjectMediaPathParams;
	queryParams: never;
	headerParams: never;
	response: CreateProjectMediaMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateProjectMediaClient>[0]>;
		return: Awaited<ReturnType<CreateProjectMediaClient>>;
	};
};
/**
 * @summary Создать
 * @link /api/project-media-files/:entityType/:entityId
 */
export function useCreateProjectMedia(
	options: {
		mutation?: UseMutationOptions<
			CreateProjectMedia['response'],
			CreateProjectMedia['error'],
			{
				entityId: CreateProjectMediaPathParams['entityId'];
				entityType: CreateProjectMediaPathParams['entityType'];
				data: CreateProjectMedia['request'];
			}
		>;
		client?: CreateProjectMedia['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useCreateProjectMedia',
	);
	return useMutation({
		mutationFn: async ({ entityId, entityType, data }) => {
			const res = await client<
				CreateProjectMedia['data'],
				CreateProjectMedia['error'],
				CreateProjectMedia['request']
			>({
				method: 'post',
				url: `/api/project-media-files/${entityType}/${entityId}`,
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
