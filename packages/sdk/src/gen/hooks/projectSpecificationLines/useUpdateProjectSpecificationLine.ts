import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateProjectSpecificationLineMutationRequest,
	UpdateProjectSpecificationLineMutationResponse,
	UpdateProjectSpecificationLinePathParams,
} from '../../types/projectSpecificationLines/UpdateProjectSpecificationLine';

type UpdateProjectSpecificationLineClient = typeof client<
	UpdateProjectSpecificationLineMutationResponse,
	Error,
	UpdateProjectSpecificationLineMutationRequest
>;
type UpdateProjectSpecificationLine = {
	data: UpdateProjectSpecificationLineMutationResponse;
	error: Error;
	request: UpdateProjectSpecificationLineMutationRequest;
	pathParams: UpdateProjectSpecificationLinePathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateProjectSpecificationLineMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateProjectSpecificationLineClient>[0]>;
		return: Awaited<ReturnType<UpdateProjectSpecificationLineClient>>;
	};
};
/**
 * @summary Обновить
 * @link /api/project-specification-lines/:id
 */
export function useUpdateProjectSpecificationLine(
	options: {
		mutation?: UseMutationOptions<
			UpdateProjectSpecificationLine['response'],
			UpdateProjectSpecificationLine['error'],
			{
				id: UpdateProjectSpecificationLinePathParams['id'];
				data?: UpdateProjectSpecificationLine['request'];
			}
		>;
		client?: UpdateProjectSpecificationLine['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useUpdateProjectSpecificationLine',
	);
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				UpdateProjectSpecificationLine['data'],
				UpdateProjectSpecificationLine['error'],
				UpdateProjectSpecificationLine['request']
			>({
				method: 'patch',
				url: `/api/project-specification-lines/${id}`,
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
