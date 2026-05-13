import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	GenerateProjectAgreementDocumentMutationResponse,
	GenerateProjectAgreementDocumentPathParams,
} from '../../types/projectAgreements/GenerateProjectAgreementDocument';

type GenerateProjectAgreementDocumentClient = typeof client<
	GenerateProjectAgreementDocumentMutationResponse,
	Error,
	never
>;
type GenerateProjectAgreementDocument = {
	data: GenerateProjectAgreementDocumentMutationResponse;
	error: Error;
	request: never;
	pathParams: GenerateProjectAgreementDocumentPathParams;
	queryParams: never;
	headerParams: never;
	response: GenerateProjectAgreementDocumentMutationResponse;
	client: {
		parameters: Partial<Parameters<GenerateProjectAgreementDocumentClient>[0]>;
		return: Awaited<ReturnType<GenerateProjectAgreementDocumentClient>>;
	};
};
/**
 * @summary Генерировать
 * @link /api/projects-additional-agreements/:id/documents/generate
 */
export function useGenerateProjectAgreementDocument(
	options: {
		mutation?: UseMutationOptions<
			GenerateProjectAgreementDocument['response'],
			GenerateProjectAgreementDocument['error'],
			{
				id: GenerateProjectAgreementDocumentPathParams['id'];
			}
		>;
		client?: GenerateProjectAgreementDocument['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useGenerateProjectAgreementDocument',
	);
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				GenerateProjectAgreementDocument['data'],
				GenerateProjectAgreementDocument['error'],
				GenerateProjectAgreementDocument['request']
			>({
				method: 'post',
				url: `/api/projects-additional-agreements/${id}/documents/generate`,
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
