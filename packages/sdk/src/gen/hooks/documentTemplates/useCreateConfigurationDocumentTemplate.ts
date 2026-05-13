import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	CreateConfigurationDocumentTemplateMutationRequest,
	CreateConfigurationDocumentTemplateMutationResponse,
} from '../../types/documentTemplates/CreateConfigurationDocumentTemplate';

type CreateConfigurationDocumentTemplateClient = typeof client<
	CreateConfigurationDocumentTemplateMutationResponse,
	Error,
	CreateConfigurationDocumentTemplateMutationRequest
>;
type CreateConfigurationDocumentTemplate = {
	data: CreateConfigurationDocumentTemplateMutationResponse;
	error: Error;
	request: CreateConfigurationDocumentTemplateMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: CreateConfigurationDocumentTemplateMutationResponse;
	client: {
		parameters: Partial<
			Parameters<CreateConfigurationDocumentTemplateClient>[0]
		>;
		return: Awaited<ReturnType<CreateConfigurationDocumentTemplateClient>>;
	};
};
/**
 * @description Создание нового шаблона документа.
 * @summary Создать
 * @link /api/document-templates
 */
export function useCreateConfigurationDocumentTemplate(
	options: {
		mutation?: UseMutationOptions<
			CreateConfigurationDocumentTemplate['response'],
			CreateConfigurationDocumentTemplate['error'],
			{
				data: CreateConfigurationDocumentTemplate['request'];
			}
		>;
		client?: CreateConfigurationDocumentTemplate['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useCreateConfigurationDocumentTemplate',
	);
	return useMutation({
		mutationFn: async ({ data }) => {
			const res = await client<
				CreateConfigurationDocumentTemplate['data'],
				CreateConfigurationDocumentTemplate['error'],
				CreateConfigurationDocumentTemplate['request']
			>({
				method: 'post',
				url: '/api/document-templates',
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
