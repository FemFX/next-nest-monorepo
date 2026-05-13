import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteProjectSpecificationLineMutationResponse,
	DeleteProjectSpecificationLinePathParams,
} from '../../types/projectSpecificationLines/DeleteProjectSpecificationLine';

type DeleteProjectSpecificationLineClient = typeof client<
	DeleteProjectSpecificationLineMutationResponse,
	Error,
	never
>;
type DeleteProjectSpecificationLine = {
	data: DeleteProjectSpecificationLineMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteProjectSpecificationLinePathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteProjectSpecificationLineMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteProjectSpecificationLineClient>[0]>;
		return: Awaited<ReturnType<DeleteProjectSpecificationLineClient>>;
	};
};
/**
 * @summary Удалить
 * @link /api/project-specification-lines/:id
 */
export function useDeleteProjectSpecificationLine(
	options: {
		mutation?: UseMutationOptions<
			DeleteProjectSpecificationLine['response'],
			DeleteProjectSpecificationLine['error'],
			{
				id: DeleteProjectSpecificationLinePathParams['id'];
			}
		>;
		client?: DeleteProjectSpecificationLine['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useDeleteProjectSpecificationLine',
	);
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				DeleteProjectSpecificationLine['data'],
				DeleteProjectSpecificationLine['error'],
				DeleteProjectSpecificationLine['request']
			>({
				method: 'delete',
				url: `/api/project-specification-lines/${id}`,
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
