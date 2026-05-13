import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateProjectSpecificationLinesMutationRequest,
	CreateProjectSpecificationLinesMutationResponse,
	CreateProjectSpecificationLinesPathParams,
} from '../../types/projectSpecificationLines/CreateProjectSpecificationLines';

type CreateProjectSpecificationLinesClient = typeof client<
	CreateProjectSpecificationLinesMutationResponse,
	Error,
	CreateProjectSpecificationLinesMutationRequest
>;
type CreateProjectSpecificationLines = {
	data: CreateProjectSpecificationLinesMutationResponse;
	error: Error;
	request: CreateProjectSpecificationLinesMutationRequest;
	pathParams: CreateProjectSpecificationLinesPathParams;
	queryParams: never;
	headerParams: never;
	response: CreateProjectSpecificationLinesMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateProjectSpecificationLinesClient>[0]>;
		return: Awaited<ReturnType<CreateProjectSpecificationLinesClient>>;
	};
};
/**
 * @summary Создать несколько
 * @link /api/projects/:projectId/specification-lines/bulk
 */
export function useCreateProjectSpecificationLines(
	options: {
		mutation?: UseMutationOptions<
			CreateProjectSpecificationLines['response'],
			CreateProjectSpecificationLines['error'],
			{
				projectId: CreateProjectSpecificationLinesPathParams['projectId'];
				data: CreateProjectSpecificationLines['request'];
			}
		>;
		client?: CreateProjectSpecificationLines['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useCreateProjectSpecificationLines',
	);
	return useMutation({
		mutationFn: async ({ projectId, data }) => {
			const res = await client<
				CreateProjectSpecificationLines['data'],
				CreateProjectSpecificationLines['error'],
				CreateProjectSpecificationLines['request']
			>({
				method: 'post',
				url: `/api/projects/${projectId}/specification-lines/bulk`,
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
