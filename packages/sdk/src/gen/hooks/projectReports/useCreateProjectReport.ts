import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateProjectReportMutationRequest,
	CreateProjectReportMutationResponse,
	CreateProjectReportPathParams,
} from '../../types/projectReports/CreateProjectReport';

type CreateProjectReportClient = typeof client<
	CreateProjectReportMutationResponse,
	Error,
	CreateProjectReportMutationRequest
>;
type CreateProjectReport = {
	data: CreateProjectReportMutationResponse;
	error: Error;
	request: CreateProjectReportMutationRequest;
	pathParams: CreateProjectReportPathParams;
	queryParams: never;
	headerParams: never;
	response: CreateProjectReportMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateProjectReportClient>[0]>;
		return: Awaited<ReturnType<CreateProjectReportClient>>;
	};
};
/**
 * @summary Создать
 * @link /api/projects/:projectId/reports
 */
export function useCreateProjectReport(
	options: {
		mutation?: UseMutationOptions<
			CreateProjectReport['response'],
			CreateProjectReport['error'],
			{
				projectId: CreateProjectReportPathParams['projectId'];
				data: CreateProjectReport['request'];
			}
		>;
		client?: CreateProjectReport['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useCreateProjectReport',
	);
	return useMutation({
		mutationFn: async ({ projectId, data }) => {
			const res = await client<
				CreateProjectReport['data'],
				CreateProjectReport['error'],
				CreateProjectReport['request']
			>({
				method: 'post',
				url: `/api/projects/${projectId}/reports`,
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
