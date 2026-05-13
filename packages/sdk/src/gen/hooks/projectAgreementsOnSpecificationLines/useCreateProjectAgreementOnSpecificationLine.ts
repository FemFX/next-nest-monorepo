import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateProjectAgreementOnSpecificationLineMutationRequest,
	CreateProjectAgreementOnSpecificationLineMutationResponse,
	CreateProjectAgreementOnSpecificationLinePathParams,
} from '../../types/projectAgreementsOnSpecificationLines/CreateProjectAgreementOnSpecificationLine';

type CreateProjectAgreementOnSpecificationLineClient = typeof client<
	CreateProjectAgreementOnSpecificationLineMutationResponse,
	Error,
	CreateProjectAgreementOnSpecificationLineMutationRequest
>;
type CreateProjectAgreementOnSpecificationLine = {
	data: CreateProjectAgreementOnSpecificationLineMutationResponse;
	error: Error;
	request: CreateProjectAgreementOnSpecificationLineMutationRequest;
	pathParams: CreateProjectAgreementOnSpecificationLinePathParams;
	queryParams: never;
	headerParams: never;
	response: CreateProjectAgreementOnSpecificationLineMutationResponse;
	client: {
		parameters: Partial<
			Parameters<CreateProjectAgreementOnSpecificationLineClient>[0]
		>;
		return: Awaited<
			ReturnType<CreateProjectAgreementOnSpecificationLineClient>
		>;
	};
};
/**
 * @summary Создать
 * @link /api/project-agreements/:agreementId/specification-lines
 */
export function useCreateProjectAgreementOnSpecificationLine(
	options: {
		mutation?: UseMutationOptions<
			CreateProjectAgreementOnSpecificationLine['response'],
			CreateProjectAgreementOnSpecificationLine['error'],
			{
				agreementId: CreateProjectAgreementOnSpecificationLinePathParams['agreementId'];
				data: CreateProjectAgreementOnSpecificationLine['request'];
			}
		>;
		client?: CreateProjectAgreementOnSpecificationLine['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useCreateProjectAgreementOnSpecificationLine',
	);
	return useMutation({
		mutationFn: async ({ agreementId, data }) => {
			const res = await client<
				CreateProjectAgreementOnSpecificationLine['data'],
				CreateProjectAgreementOnSpecificationLine['error'],
				CreateProjectAgreementOnSpecificationLine['request']
			>({
				method: 'post',
				url: `/api/project-agreements/${agreementId}/specification-lines`,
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
