import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateProjectReportMutationRequest,
	UpdateProjectReportMutationResponse,
	UpdateProjectReportPathParams,
} from '../../types/projectReports/UpdateProjectReport';

type UpdateProjectReportClient = typeof client<
	UpdateProjectReportMutationResponse,
	Error,
	UpdateProjectReportMutationRequest
>;
type UpdateProjectReport = {
	data: UpdateProjectReportMutationResponse;
	error: Error;
	request: UpdateProjectReportMutationRequest;
	pathParams: UpdateProjectReportPathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateProjectReportMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateProjectReportClient>[0]>;
		return: Awaited<ReturnType<UpdateProjectReportClient>>;
	};
};
/**
 * @summary Обновить
 * @link /api/project-reports/:id
 */
export function useUpdateProjectReport(
	options: {
		mutation?: UseMutationOptions<
			UpdateProjectReport['response'],
			UpdateProjectReport['error'],
			{
				id: UpdateProjectReportPathParams['id'];
				data?: UpdateProjectReport['request'];
			}
		>;
		client?: UpdateProjectReport['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useUpdateProjectReport',
	);
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				UpdateProjectReport['data'],
				UpdateProjectReport['error'],
				UpdateProjectReport['request']
			>({
				method: 'patch',
				url: `/api/project-reports/${id}`,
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
