import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteProjectAgreementMutationResponse,
	DeleteProjectAgreementPathParams,
} from '../../types/projectAgreements/DeleteProjectAgreement';

type DeleteProjectAgreementClient = typeof client<
	DeleteProjectAgreementMutationResponse,
	Error,
	never
>;
type DeleteProjectAgreement = {
	data: DeleteProjectAgreementMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteProjectAgreementPathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteProjectAgreementMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteProjectAgreementClient>[0]>;
		return: Awaited<ReturnType<DeleteProjectAgreementClient>>;
	};
};
/**
 * @summary Удалить
 * @link /api/project-additional-agreements/:id
 */
export function useDeleteProjectAgreement(
	options: {
		mutation?: UseMutationOptions<
			DeleteProjectAgreement['response'],
			DeleteProjectAgreement['error'],
			{
				id: DeleteProjectAgreementPathParams['id'];
			}
		>;
		client?: DeleteProjectAgreement['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useDeleteProjectAgreement',
	);
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				DeleteProjectAgreement['data'],
				DeleteProjectAgreement['error'],
				DeleteProjectAgreement['request']
			>({
				method: 'delete',
				url: `/api/project-additional-agreements/${id}`,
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
