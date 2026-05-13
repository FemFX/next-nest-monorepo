import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateProjectAgreementMutationRequest,
	UpdateProjectAgreementMutationResponse,
	UpdateProjectAgreementPathParams,
} from '../../types/projectAgreements/UpdateProjectAgreement';

type UpdateProjectAgreementClient = typeof client<
	UpdateProjectAgreementMutationResponse,
	Error,
	UpdateProjectAgreementMutationRequest
>;
type UpdateProjectAgreement = {
	data: UpdateProjectAgreementMutationResponse;
	error: Error;
	request: UpdateProjectAgreementMutationRequest;
	pathParams: UpdateProjectAgreementPathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateProjectAgreementMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateProjectAgreementClient>[0]>;
		return: Awaited<ReturnType<UpdateProjectAgreementClient>>;
	};
};
/**
 * @summary Обновить
 * @link /api/project-additional-agreements/:id
 */
export function useUpdateProjectAgreement(
	options: {
		mutation?: UseMutationOptions<
			UpdateProjectAgreement['response'],
			UpdateProjectAgreement['error'],
			{
				id: UpdateProjectAgreementPathParams['id'];
				data?: UpdateProjectAgreement['request'];
			}
		>;
		client?: UpdateProjectAgreement['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useUpdateProjectAgreement',
	);
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				UpdateProjectAgreement['data'],
				UpdateProjectAgreement['error'],
				UpdateProjectAgreement['request']
			>({
				method: 'patch',
				url: `/api/project-additional-agreements/${id}`,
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
