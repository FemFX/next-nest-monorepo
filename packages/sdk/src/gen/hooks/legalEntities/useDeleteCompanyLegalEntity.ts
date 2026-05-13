import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteCompanyLegalEntityMutationResponse,
	DeleteCompanyLegalEntityPathParams,
} from '../../types/legalEntities/DeleteCompanyLegalEntity';

type DeleteCompanyLegalEntityClient = typeof client<
	DeleteCompanyLegalEntityMutationResponse,
	Error,
	never
>;
type DeleteCompanyLegalEntity = {
	data: DeleteCompanyLegalEntityMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteCompanyLegalEntityPathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteCompanyLegalEntityMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteCompanyLegalEntityClient>[0]>;
		return: Awaited<ReturnType<DeleteCompanyLegalEntityClient>>;
	};
};
/**
 * @description Удаление юридического лица компании.
 * @summary Удалить
 * @link /api/legal-entities/:id
 */
export function useDeleteCompanyLegalEntity(
	options: {
		mutation?: UseMutationOptions<
			DeleteCompanyLegalEntity['response'],
			DeleteCompanyLegalEntity['error'],
			{
				id: DeleteCompanyLegalEntityPathParams['id'];
			}
		>;
		client?: DeleteCompanyLegalEntity['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useDeleteCompanyLegalEntity',
	);
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				DeleteCompanyLegalEntity['data'],
				DeleteCompanyLegalEntity['error'],
				DeleteCompanyLegalEntity['request']
			>({
				method: 'delete',
				url: `/api/legal-entities/${id}`,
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
