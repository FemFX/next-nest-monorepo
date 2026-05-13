import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateConfigurationDocumentTemplateMutationRequest,
	UpdateConfigurationDocumentTemplateMutationResponse,
	UpdateConfigurationDocumentTemplatePathParams,
} from '../../types/documentTemplates/UpdateConfigurationDocumentTemplate';

type UpdateConfigurationDocumentTemplateClient = typeof client<
	UpdateConfigurationDocumentTemplateMutationResponse,
	Error,
	UpdateConfigurationDocumentTemplateMutationRequest
>;
type UpdateConfigurationDocumentTemplate = {
	data: UpdateConfigurationDocumentTemplateMutationResponse;
	error: Error;
	request: UpdateConfigurationDocumentTemplateMutationRequest;
	pathParams: UpdateConfigurationDocumentTemplatePathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateConfigurationDocumentTemplateMutationResponse;
	client: {
		parameters: Partial<
			Parameters<UpdateConfigurationDocumentTemplateClient>[0]
		>;
		return: Awaited<ReturnType<UpdateConfigurationDocumentTemplateClient>>;
	};
};
/**
 * @description Обновление существующего шаблона документа.
 * @summary Обновить
 * @link /api/document-templates/:id
 */
export function useUpdateConfigurationDocumentTemplate(
	options: {
		mutation?: UseMutationOptions<
			UpdateConfigurationDocumentTemplate['response'],
			UpdateConfigurationDocumentTemplate['error'],
			{
				id: UpdateConfigurationDocumentTemplatePathParams['id'];
				data?: UpdateConfigurationDocumentTemplate['request'];
			}
		>;
		client?: UpdateConfigurationDocumentTemplate['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useUpdateConfigurationDocumentTemplate',
	);
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				UpdateConfigurationDocumentTemplate['data'],
				UpdateConfigurationDocumentTemplate['error'],
				UpdateConfigurationDocumentTemplate['request']
			>({
				method: 'patch',
				url: `/api/document-templates/${id}`,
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
