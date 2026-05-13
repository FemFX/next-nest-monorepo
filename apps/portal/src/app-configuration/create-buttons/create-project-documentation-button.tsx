'use client';

import NiceModal from '@ebay/nice-modal-react';

import { CreateButton } from '@/components/ui/create-button';
// import Can from '@/lib/casl/components/can';
import { dynamicComponent } from '@/utils/dynamic-component';

const CreateProjectDocumentationModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-project-documentation').then(
		(e) => e.CreateProjectDocumentationModal,
	),
);

export function CreateProjectDocumentationButton({
	projectId,
}: {
	projectId: number;
}) {
	return (
		// <Can I="create" a="ProjectMember">
		<CreateButton
			className="ml-5"
			onClick={() =>
				NiceModal.show(CreateProjectDocumentationModal, { projectId })
			}
		>
			Добавить документацию
		</CreateButton>
		// </Can>
	);
}
