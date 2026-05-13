import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateProjectAgreementOnSpecificationLineMutationRequest,
	UpdateProjectAgreementOnSpecificationLineMutationResponse,
	UpdateProjectAgreementOnSpecificationLinePathParams,
} from '../../types/projectAgreementsOnSpecificationLines/UpdateProjectAgreementOnSpecificationLine';

type UpdateProjectAgreementOnSpecificationLineClient = typeof client<
	UpdateProjectAgreementOnSpecificationLineMutationResponse,
	Error,
	UpdateProjectAgreementOnSpecificationLineMutationRequest
>;
type UpdateProjectAgreementOnSpecificationLine = {
	data: UpdateProjectAgreementOnSpecificationLineMutationResponse;
	error: Error;
	request: UpdateProjectAgreementOnSpecificationLineMutationRequest;
	pathParams: UpdateProjectAgreementOnSpecificationLinePathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateProjectAgreementOnSpecificationLineMutationResponse;
	client: {
		parameters: Partial<
			Parameters<UpdateProjectAgreementOnSpecificationLineClient>[0]
		>;
		return: Awaited<
			ReturnType<UpdateProjectAgreementOnSpecificationLineClient>
		>;
	};
};
/**
 * @summary Обновить
 * @link /api/project-agreements/:agreementId/specification-lines/:lineId
 */
export function useUpdateProjectAgreementOnSpecificationLine(
	options: {
		mutation?: UseMutationOptions<
			UpdateProjectAgreementOnSpecificationLine['response'],
			UpdateProjectAgreementOnSpecificationLine['error'],
			{
				lineId: UpdateProjectAgreementOnSpecificationLinePathParams['lineId'];
				agreementId: UpdateProjectAgreementOnSpecificationLinePathParams['agreementId'];
				data: UpdateProjectAgreementOnSpecificationLine['request'];
			}
		>;
		client?: UpdateProjectAgreementOnSpecificationLine['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useUpdateProjectAgreementOnSpecificationLine',
	);
	return useMutation({
		mutationFn: async ({ lineId, agreementId, data }) => {
			const res = await client<
				UpdateProjectAgreementOnSpecificationLine['data'],
				UpdateProjectAgreementOnSpecificationLine['error'],
				UpdateProjectAgreementOnSpecificationLine['request']
			>({
				method: 'patch',
				url: `/api/project-agreements/${agreementId}/specification-lines/${lineId}`,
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
