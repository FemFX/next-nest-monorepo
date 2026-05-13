'use client';

import NiceModal from '@ebay/nice-modal-react';

import { CreateButton } from '@/components/ui/create-button';
import { dynamicComponent } from '@/utils/dynamic-component';
import { ButtonButtonProps } from '@gravity-ui/uikit';

const CreateDocumentTemplateModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-document-template').then(
		(e) => e.CreateDocumentTemplateModal,
	),
);

export function CreateDocumentTemplateButton(props: ButtonButtonProps) {
	return (
		// <Can I="create" a="Task">
		<CreateButton
			{...props}
			onClick={() => NiceModal.show(CreateDocumentTemplateModal, {})}
		>
			Новый шаблон
		</CreateButton>
		// </Can>
	);
}
