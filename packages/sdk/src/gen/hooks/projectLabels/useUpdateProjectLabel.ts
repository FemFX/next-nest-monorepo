import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateProjectLabelMutationRequest,
	UpdateProjectLabelMutationResponse,
	UpdateProjectLabelPathParams,
} from '../../types/projectLabels/UpdateProjectLabel';

type UpdateProjectLabelClient = typeof client<
	UpdateProjectLabelMutationResponse,
	Error,
	UpdateProjectLabelMutationRequest
>;
type UpdateProjectLabel = {
	data: UpdateProjectLabelMutationResponse;
	error: Error;
	request: UpdateProjectLabelMutationRequest;
	pathParams: UpdateProjectLabelPathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateProjectLabelMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateProjectLabelClient>[0]>;
		return: Awaited<ReturnType<UpdateProjectLabelClient>>;
	};
};
/**
 * @summary Обновить
 * @link /api/project-labels/:id
 */
export function useUpdateProjectLabel(
	options: {
		mutation?: UseMutationOptions<
			UpdateProjectLabel['response'],
			UpdateProjectLabel['error'],
			{
				id: UpdateProjectLabelPathParams['id'];
				data?: UpdateProjectLabel['request'];
			}
		>;
		client?: UpdateProjectLabel['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useUpdateProjectLabel',
	);
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				UpdateProjectLabel['data'],
				UpdateProjectLabel['error'],
				UpdateProjectLabel['request']
			>({
				method: 'patch',
				url: `/api/project-labels/${id}`,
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
