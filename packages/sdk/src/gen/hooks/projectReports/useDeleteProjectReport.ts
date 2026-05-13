import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteProjectReportMutationResponse,
	DeleteProjectReportPathParams,
} from '../../types/projectReports/DeleteProjectReport';

type DeleteProjectReportClient = typeof client<
	DeleteProjectReportMutationResponse,
	Error,
	never
>;
type DeleteProjectReport = {
	data: DeleteProjectReportMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteProjectReportPathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteProjectReportMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteProjectReportClient>[0]>;
		return: Awaited<ReturnType<DeleteProjectReportClient>>;
	};
};
/**
 * @summary Удалить
 * @link /api/project-reports/:id
 */
export function useDeleteProjectReport(
	options: {
		mutation?: UseMutationOptions<
			DeleteProjectReport['response'],
			DeleteProjectReport['error'],
			{
				id: DeleteProjectReportPathParams['id'];
			}
		>;
		client?: DeleteProjectReport['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useDeleteProjectReport',
	);
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				DeleteProjectReport['data'],
				DeleteProjectReport['error'],
				DeleteProjectReport['request']
			>({
				method: 'delete',
				url: `/api/project-reports/${id}`,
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
