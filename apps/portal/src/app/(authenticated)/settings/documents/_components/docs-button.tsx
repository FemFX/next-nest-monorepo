'use client';

import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { CircleInfo } from '@gravity-ui/icons';
import { Button, Icon } from '@gravity-ui/uikit';

const DocumentsDocsDialog = dynamicComponent(
	() =>
		import('@/app-configuration/modals/documents-docs').then(
			(e) => e.DocumentsDocsDialog,
		),
	{ ssr: false },
);

export const DocumentsDocsButton = () => {
	return (
		<Button onClick={() => NiceModal.show(DocumentsDocsDialog)} view="flat">
			<Icon
				className="g-help-mark cursor-pointer! text-gray-400"
				data={CircleInfo}
			/>
		</Button>
	);
};
