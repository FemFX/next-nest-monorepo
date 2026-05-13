import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateCompanyLegalEntityMutationRequest,
	CreateCompanyLegalEntityMutationResponse,
} from '../../types/legalEntities/CreateCompanyLegalEntity';

type CreateCompanyLegalEntityClient = typeof client<
	CreateCompanyLegalEntityMutationResponse,
	Error,
	CreateCompanyLegalEntityMutationRequest
>;
type CreateCompanyLegalEntity = {
	data: CreateCompanyLegalEntityMutationResponse;
	error: Error;
	request: CreateCompanyLegalEntityMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: CreateCompanyLegalEntityMutationResponse;
	client: {
		parameters: Partial<Parameters<CreateCompanyLegalEntityClient>[0]>;
		return: Awaited<ReturnType<CreateCompanyLegalEntityClient>>;
	};
};
/**
 * @description Создание нового юридического лица компании.
 * @summary Создать
 * @link /api/legal-entities
 */
export function useCreateCompanyLegalEntity(
	options: {
		mutation?: UseMutationOptions<
			CreateCompanyLegalEntity['response'],
			CreateCompanyLegalEntity['error'],
			{
				data: CreateCompanyLegalEntity['request'];
			}
		>;
		client?: CreateCompanyLegalEntity['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useCreateCompanyLegalEntity',
	);
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				CreateCompanyLegalEntity['data'],
				CreateCompanyLegalEntity['error'],
				CreateCompanyLegalEntity['request']
			>({
				method: 'post',
				url: '/api/legal-entities',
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
