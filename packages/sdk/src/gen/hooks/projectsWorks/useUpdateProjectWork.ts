import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateProjectWorkMutationRequest,
	UpdateProjectWorkMutationResponse,
	UpdateProjectWorkPathParams,
} from '../../types/projectsWorks/UpdateProjectWork';

type UpdateProjectWorkClient = typeof client<
	UpdateProjectWorkMutationResponse,
	Error,
	UpdateProjectWorkMutationRequest
>;
type UpdateProjectWork = {
	data: UpdateProjectWorkMutationResponse;
	error: Error;
	request: UpdateProjectWorkMutationRequest;
	pathParams: UpdateProjectWorkPathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateProjectWorkMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateProjectWorkClient>[0]>;
		return: Awaited<ReturnType<UpdateProjectWorkClient>>;
	};
};
/**
 * @summary Обновить
 * @link /api/project-works/:id
 */
export function useUpdateProjectWork(
	options: {
		mutation?: UseMutationOptions<
			UpdateProjectWork['response'],
			UpdateProjectWork['error'],
			{
				id: UpdateProjectWorkPathParams['id'];
				data?: UpdateProjectWork['request'];
			}
		>;
		client?: UpdateProjectWork['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useUpdateProjectWork',
	);
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				UpdateProjectWork['data'],
				UpdateProjectWork['error'],
				UpdateProjectWork['request']
			>({
				method: 'patch',
				url: `/api/project-works/${id}`,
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
