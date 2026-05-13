import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteProjectLabelMutationResponse,
	DeleteProjectLabelPathParams,
} from '../../types/projectLabels/DeleteProjectLabel';

type DeleteProjectLabelClient = typeof client<
	DeleteProjectLabelMutationResponse,
	Error,
	never
>;
type DeleteProjectLabel = {
	data: DeleteProjectLabelMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteProjectLabelPathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteProjectLabelMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteProjectLabelClient>[0]>;
		return: Awaited<ReturnType<DeleteProjectLabelClient>>;
	};
};
/**
 * @summary Удалить
 * @link /api/project-labels/:id
 */
export function useDeleteProjectLabel(
	options: {
		mutation?: UseMutationOptions<
			DeleteProjectLabel['response'],
			DeleteProjectLabel['error'],
			{
				id: DeleteProjectLabelPathParams['id'];
			}
		>;
		client?: DeleteProjectLabel['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useDeleteProjectLabel',
	);
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				DeleteProjectLabel['data'],
				DeleteProjectLabel['error'],
				DeleteProjectLabel['request']
			>({
				method: 'delete',
				url: `/api/project-labels/${id}`,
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
