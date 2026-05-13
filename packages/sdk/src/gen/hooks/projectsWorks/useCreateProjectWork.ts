import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateProjectWorkMutationRequest,
	CreateProjectWorkMutationResponse,
	CreateProjectWorkPathParams,
} from '../../types/projectsWorks/CreateProjectWork';

type CreateProjectWorkClient = typeof client<
	CreateProjectWorkMutationResponse,
	Error,
	CreateProjectWorkMutationRequest
>;
type CreateProjectWork = {
	data: CreateProjectWorkMutationResponse;
	error: Error;
	request: CreateProjectWorkMutationRequest;
	pathParams: CreateProjectWorkPathParams;
	queryParams: never;
	headerParams: never;
	response: CreateProjectWorkMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateProjectWorkClient>[0]>;
		return: Awaited<ReturnType<CreateProjectWorkClient>>;
	};
};
/**
 * @summary Создать
 * @link /api/project-stages/:stageId/works
 */
export function useCreateProjectWork(
	options: {
		mutation?: UseMutationOptions<
			CreateProjectWork['response'],
			CreateProjectWork['error'],
			{
				stageId: CreateProjectWorkPathParams['stageId'];
				data: CreateProjectWork['request'];
			}
		>;
		client?: CreateProjectWork['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useCreateProjectWork',
	);
	return useMutation({
		mutationFn: async ({ stageId, data }) => {
			const res = await client<
				CreateProjectWork['data'],
				CreateProjectWork['error'],
				CreateProjectWork['request']
			>({
				method: 'post',
				url: `/api/project-stages/${stageId}/works`,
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
