import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	ReorderProjectSpecificationLinesMutationRequest,
	ReorderProjectSpecificationLinesMutationResponse,
	ReorderProjectSpecificationLinesPathParams,
} from '../../types/projectSpecificationLines/ReorderProjectSpecificationLines';

type ReorderProjectSpecificationLinesClient = typeof client<
	ReorderProjectSpecificationLinesMutationResponse,
	Error,
	ReorderProjectSpecificationLinesMutationRequest
>;
type ReorderProjectSpecificationLines = {
	data: ReorderProjectSpecificationLinesMutationResponse;
	error: Error;
	request: ReorderProjectSpecificationLinesMutationRequest;
	pathParams: ReorderProjectSpecificationLinesPathParams;
	queryParams: never;
	headerParams: never;
	response: ReorderProjectSpecificationLinesMutationResponse;
	client: {
		parameters: Partial<Parameters<ReorderProjectSpecificationLinesClient>[0]>;
		return: Awaited<ReturnType<ReorderProjectSpecificationLinesClient>>;
	};
};
/**
 * @summary Сортировать
 * @link /api/projects/:projectId/specification-lines/reorder
 */
export function useReorderProjectSpecificationLines(
	options: {
		mutation?: UseMutationOptions<
			ReorderProjectSpecificationLines['response'],
			ReorderProjectSpecificationLines['error'],
			{
				projectId: ReorderProjectSpecificationLinesPathParams['projectId'];
				data?: ReorderProjectSpecificationLines['request'];
			}
		>;
		client?: ReorderProjectSpecificationLines['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useReorderProjectSpecificationLines',
	);
	return useMutation({
		mutationFn: async ({ projectId, data }) => {
			const res = await client<
				ReorderProjectSpecificationLines['data'],
				ReorderProjectSpecificationLines['error'],
				ReorderProjectSpecificationLines['request']
			>({
				method: 'patch',
				url: `/api/projects/${projectId}/specification-lines/reorder`,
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
