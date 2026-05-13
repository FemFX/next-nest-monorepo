import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateProjectResourceMutationRequest,
	CreateProjectResourceMutationResponse,
	CreateProjectResourcePathParams,
} from '../../types/projectsResources/CreateProjectResource';

type CreateProjectResourceClient = typeof client<
	CreateProjectResourceMutationResponse,
	Error,
	CreateProjectResourceMutationRequest
>;
type CreateProjectResource = {
	data: CreateProjectResourceMutationResponse;
	error: Error;
	request: CreateProjectResourceMutationRequest;
	pathParams: CreateProjectResourcePathParams;
	queryParams: never;
	headerParams: never;
	response: CreateProjectResourceMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateProjectResourceClient>[0]>;
		return: Awaited<ReturnType<CreateProjectResourceClient>>;
	};
};
/**
 * @summary Создать
 * @link /api/project-works/:workId/resources
 */
export function useCreateProjectResource(
	options: {
		mutation?: UseMutationOptions<
			CreateProjectResource['response'],
			CreateProjectResource['error'],
			{
				workId: CreateProjectResourcePathParams['workId'];
				data: CreateProjectResource['request'];
			}
		>;
		client?: CreateProjectResource['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useCreateProjectResource',
	);
	return useMutation({
		mutationFn: async ({ workId, data }) => {
			const res = await client<
				CreateProjectResource['data'],
				CreateProjectResource['error'],
				CreateProjectResource['request']
			>({
				method: 'post',
				url: `/api/project-works/${workId}/resources`,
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
