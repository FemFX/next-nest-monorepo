import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	ExportSpecificationMutationResponse,
	ExportSpecificationPathParams,
} from '../../types/projectSpecificationLines/ExportSpecification';

type ExportSpecificationClient = typeof client<
	ExportSpecificationMutationResponse,
	Error,
	never
>;
type ExportSpecification = {
	data: ExportSpecificationMutationResponse;
	error: Error;
	request: never;
	pathParams: ExportSpecificationPathParams;
	queryParams: never;
	headerParams: never;
	response: ExportSpecificationMutationResponse;
	client: {
		parameters: Partial<Parameters<ExportSpecificationClient>[0]>;
		return: Awaited<ReturnType<ExportSpecificationClient>>;
	};
};
/**
 * @summary Экспортировать
 * @link /api/projects/:projectId/specification-lines/export
 */
export function useExportSpecification(
	options: {
		mutation?: UseMutationOptions<
			ExportSpecification['response'],
			ExportSpecification['error'],
			{
				projectId: ExportSpecificationPathParams['projectId'];
			}
		>;
		client?: ExportSpecification['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useExportSpecification',
	);
	return useMutation({
		mutationFn: async ({ projectId }) => {
			const res = await client<
				ExportSpecification['data'],
				ExportSpecification['error'],
				ExportSpecification['request']
			>({
				method: 'post',
				url: `/api/projects/${projectId}/specification-lines/export`,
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
