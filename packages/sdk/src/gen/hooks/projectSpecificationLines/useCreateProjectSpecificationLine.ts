import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateProjectSpecificationLineMutationRequest,
	CreateProjectSpecificationLineMutationResponse,
	CreateProjectSpecificationLinePathParams,
} from '../../types/projectSpecificationLines/CreateProjectSpecificationLine';

type CreateProjectSpecificationLineClient = typeof client<
	CreateProjectSpecificationLineMutationResponse,
	Error,
	CreateProjectSpecificationLineMutationRequest
>;
type CreateProjectSpecificationLine = {
	data: CreateProjectSpecificationLineMutationResponse;
	error: Error;
	request: CreateProjectSpecificationLineMutationRequest;
	pathParams: CreateProjectSpecificationLinePathParams;
	queryParams: never;
	headerParams: never;
	response: CreateProjectSpecificationLineMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateProjectSpecificationLineClient>[0]>;
		return: Awaited<ReturnType<CreateProjectSpecificationLineClient>>;
	};
};
/**
 * @summary Создать
 * @link /api/projects/:projectId/specification-lines
 */
export function useCreateProjectSpecificationLine(
	options: {
		mutation?: UseMutationOptions<
			CreateProjectSpecificationLine['response'],
			CreateProjectSpecificationLine['error'],
			{
				projectId: CreateProjectSpecificationLinePathParams['projectId'];
				data: CreateProjectSpecificationLine['request'];
			}
		>;
		client?: CreateProjectSpecificationLine['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useCreateProjectSpecificationLine',
	);
	return useMutation({
		mutationFn: async ({ projectId, data }) => {
			const res = await client<
				CreateProjectSpecificationLine['data'],
				CreateProjectSpecificationLine['error'],
				CreateProjectSpecificationLine['request']
			>({
				method: 'post',
				url: `/api/projects/${projectId}/specification-lines`,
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
