import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	HandleProjectSpecificationLinesMutationRequest,
	HandleProjectSpecificationLinesMutationResponse,
	HandleProjectSpecificationLinesPathParams,
} from '../../types/projectSpecificationLines/HandleProjectSpecificationLines';

type HandleProjectSpecificationLinesClient = typeof client<
	HandleProjectSpecificationLinesMutationResponse,
	Error,
	HandleProjectSpecificationLinesMutationRequest
>;
type HandleProjectSpecificationLines = {
	data: HandleProjectSpecificationLinesMutationResponse;
	error: Error;
	request: HandleProjectSpecificationLinesMutationRequest;
	pathParams: HandleProjectSpecificationLinesPathParams;
	queryParams: never;
	headerParams: never;
	response: HandleProjectSpecificationLinesMutationResponse;
	client: {
		parameters: Partial<Parameters<HandleProjectSpecificationLinesClient>[0]>;
		return: Awaited<ReturnType<HandleProjectSpecificationLinesClient>>;
	};
};
/**
 * @summary Редактировать несколько
 * @link /api/projects/:projectId/specification-lines/bulk
 */
export function useHandleProjectSpecificationLines(
	options: {
		mutation?: UseMutationOptions<
			HandleProjectSpecificationLines['response'],
			HandleProjectSpecificationLines['error'],
			{
				projectId: HandleProjectSpecificationLinesPathParams['projectId'];
				data: HandleProjectSpecificationLines['request'];
			}
		>;
		client?: HandleProjectSpecificationLines['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useHandleProjectSpecificationLines',
	);
	return useMutation({
		mutationFn: async ({ projectId, data }) => {
			const res = await client<
				HandleProjectSpecificationLines['data'],
				HandleProjectSpecificationLines['error'],
				HandleProjectSpecificationLines['request']
			>({
				method: 'patch',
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
