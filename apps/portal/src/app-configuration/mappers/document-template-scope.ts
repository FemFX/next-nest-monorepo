import { DocumentTemplateScope } from '@manage-easy/sdk/types';

import { getOptions } from './_options';

export const documentTemplateScopeMapper: Record<
	DocumentTemplateScope,
	string
> = {
	[DocumentTemplateScope.Contract]: 'Договор подряда',
	[DocumentTemplateScope.AdditionalAgreement]: 'Дополнительное соглашение',
	[DocumentTemplateScope.ArchitecturalDesign]:
		'Договор на услуги проектирования',
};

export const documentTemplateScopeOptions = getOptions(
	Object.values(DocumentTemplateScope),
	documentTemplateScopeMapper,
);
