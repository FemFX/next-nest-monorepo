import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateCompanyLegalEntityMutationRequest,
	UpdateCompanyLegalEntityMutationResponse,
	UpdateCompanyLegalEntityPathParams,
} from '../../types/legalEntities/UpdateCompanyLegalEntity';

type UpdateCompanyLegalEntityClient = typeof client<
	UpdateCompanyLegalEntityMutationResponse,
	Error,
	UpdateCompanyLegalEntityMutationRequest
>;
type UpdateCompanyLegalEntity = {
	data: UpdateCompanyLegalEntityMutationResponse;
	error: Error;
	request: UpdateCompanyLegalEntityMutationRequest;
	pathParams: UpdateCompanyLegalEntityPathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateCompanyLegalEntityMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateCompanyLegalEntityClient>[0]>;
		return: Awaited<ReturnType<UpdateCompanyLegalEntityClient>>;
	};
};
/**
 * @description Обновление существующего юридического лица компании.
 * @summary Обновить
 * @link /api/legal-entities/:id
 */
export function useUpdateCompanyLegalEntity(
	options: {
		mutation?: UseMutationOptions<
			UpdateCompanyLegalEntity['response'],
			UpdateCompanyLegalEntity['error'],
			{
				id: UpdateCompanyLegalEntityPathParams['id'];
				data?: UpdateCompanyLegalEntity['request'];
			}
		>;
		client?: UpdateCompanyLegalEntity['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useUpdateCompanyLegalEntity',
	);
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				UpdateCompanyLegalEntity['data'],
				UpdateCompanyLegalEntity['error'],
				UpdateCompanyLegalEntity['request']
			>({
				method: 'patch',
				url: `/api/legal-entities/${id}`,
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
