import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	ImportSpecificationMutationResponse,
	ImportSpecificationPathParams,
	ImportSpecificationQueryParams,
} from '../../types/projectSpecificationLines/ImportSpecification';

type ImportSpecificationClient = typeof client<
	ImportSpecificationMutationResponse,
	Error,
	never
>;
type ImportSpecification = {
	data: ImportSpecificationMutationResponse;
	error: Error;
	request: never;
	pathParams: ImportSpecificationPathParams;
	queryParams: ImportSpecificationQueryParams;
	headerParams: never;
	response: ImportSpecificationMutationResponse;
	client: {
		parameters: Partial<Parameters<ImportSpecificationClient>[0]>;
		return: Awaited<ReturnType<ImportSpecificationClient>>;
	};
};
/**
 * @summary Импортировать
 * @link /api/projects/:projectId/specification-lines/import
 */
export function useImportSpecification(
	options: {
		mutation?: UseMutationOptions<
			ImportSpecification['response'],
			ImportSpecification['error'],
			{
				projectId: ImportSpecificationPathParams['projectId'];
				params?: ImportSpecification['queryParams'];
			}
		>;
		client?: ImportSpecification['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useImportSpecification',
	);
	return useMutation({
		mutationFn: async ({ projectId, params }) => {
			const res = await client<
				ImportSpecification['data'],
				ImportSpecification['error'],
				ImportSpecification['request']
			>({
				method: 'post',
				url: `/api/projects/${projectId}/specification-lines/import`,
				params,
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
