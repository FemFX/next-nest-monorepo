import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateProjectAgreementMutationRequest,
	CreateProjectAgreementMutationResponse,
	CreateProjectAgreementPathParams,
} from '../../types/projectAgreements/CreateProjectAgreement';

type CreateProjectAgreementClient = typeof client<
	CreateProjectAgreementMutationResponse,
	Error,
	CreateProjectAgreementMutationRequest
>;
type CreateProjectAgreement = {
	data: CreateProjectAgreementMutationResponse;
	error: Error;
	request: CreateProjectAgreementMutationRequest;
	pathParams: CreateProjectAgreementPathParams;
	queryParams: never;
	headerParams: never;
	response: CreateProjectAgreementMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateProjectAgreementClient>[0]>;
		return: Awaited<ReturnType<CreateProjectAgreementClient>>;
	};
};
/**
 * @summary Создать
 * @link /api/projects/:projectId/additional-agreements
 */
export function useCreateProjectAgreement(
	options: {
		mutation?: UseMutationOptions<
			CreateProjectAgreement['response'],
			CreateProjectAgreement['error'],
			{
				projectId: CreateProjectAgreementPathParams['projectId'];
				data: CreateProjectAgreement['request'];
			}
		>;
		client?: CreateProjectAgreement['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useCreateProjectAgreement',
	);
	return useMutation({
		mutationFn: async ({ projectId, data }) => {
			const res = await client<
				CreateProjectAgreement['data'],
				CreateProjectAgreement['error'],
				CreateProjectAgreement['request']
			>({
				method: 'post',
				url: `/api/projects/${projectId}/additional-agreements`,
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
