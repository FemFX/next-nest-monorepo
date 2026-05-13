import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteConfigurationDocumentTemplateMutationResponse,
	DeleteConfigurationDocumentTemplatePathParams,
} from '../../types/documentTemplates/DeleteConfigurationDocumentTemplate';

type DeleteConfigurationDocumentTemplateClient = typeof client<
	DeleteConfigurationDocumentTemplateMutationResponse,
	Error,
	never
>;
type DeleteConfigurationDocumentTemplate = {
	data: DeleteConfigurationDocumentTemplateMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteConfigurationDocumentTemplatePathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteConfigurationDocumentTemplateMutationResponse;
	client: {
		parameters: Partial<
			Parameters<DeleteConfigurationDocumentTemplateClient>[0]
		>;
		return: Awaited<ReturnType<DeleteConfigurationDocumentTemplateClient>>;
	};
};
/**
 * @description Удаление шаблона документа.
 * @summary Удалить
 * @link /api/document-templates/:id
 */
export function useDeleteConfigurationDocumentTemplate(
	options: {
		mutation?: UseMutationOptions<
			DeleteConfigurationDocumentTemplate['response'],
			DeleteConfigurationDocumentTemplate['error'],
			{
				id: DeleteConfigurationDocumentTemplatePathParams['id'];
			}
		>;
		client?: DeleteConfigurationDocumentTemplate['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation(
		'useDeleteConfigurationDocumentTemplate',
	);
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				DeleteConfigurationDocumentTemplate['data'],
				DeleteConfigurationDocumentTemplate['error'],
				DeleteConfigurationDocumentTemplate['request']
			>({
				method: 'delete',
				url: `/api/document-templates/${id}`,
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
