import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteProjectAgreementOnSpecificationLineMutationResponse,
	DeleteProjectAgreementOnSpecificationLinePathParams,
} from '../../types/projectAgreementsOnSpecificationLines/DeleteProjectAgreementOnSpecificationLine';

type DeleteProjectAgreementOnSpecificationLineClient = typeof client<
	DeleteProjectAgreementOnSpecificationLineMutationResponse,
	Error,
	never
>;
type DeleteProjectAgreementOnSpecificationLine = {
	data: DeleteProjectAgreementOnSpecificationLineMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteProjectAgreementOnSpecificationLinePathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteProjectAgreementOnSpecificationLineMutationResponse;
	client: {
		parameters: Partial<
			Parameters<DeleteProjectAgreementOnSpecificationLineClient>[0]
		>;
		return: Awaited<
			ReturnType<DeleteProjectAgreementOnSpecificationLineClient>
		>;
	};
};
/**
 * @summary Удалить
 * @link /api/project-agreements/:agreementId/specification-lines/:lineId
 */
export function useDeleteProjectAgreementOnSpecificationLine(
	options: {
		mutation?: UseMutationOptions<
			DeleteProjectAgreementOnSpecificationLine['response'],
			DeleteProjectAgreementOnSpecificationLine['error'],
			{
				lineId: DeleteProjectAgreementOnSpecificationLinePathParams['lineId'];
				agreementId: DeleteProjectAgreementOnSpecificationLinePathParams['agreementId'];
			}
		>;
		client?: DeleteProjectAgreementOnSpecificationLine['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useDeleteProjectAgreementOnSpecificationLine',
	);
	return useMutation({
		mutationFn: async ({ lineId, agreementId }) => {
			const res = await client<
				DeleteProjectAgreementOnSpecificationLine['data'],
				DeleteProjectAgreementOnSpecificationLine['error'],
				DeleteProjectAgreementOnSpecificationLine['request']
			>({
				method: 'delete',
				url: `/api/project-agreements/${agreementId}/specification-lines/${lineId}`,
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
