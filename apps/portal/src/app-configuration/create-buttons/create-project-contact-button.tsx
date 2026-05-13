'use client';

import NiceModal from '@ebay/nice-modal-react';

import { CreateButton } from '@/components/ui/create-button';
import Can from '@/lib/casl/components/can';
import { dynamicComponent } from '@/utils/dynamic-component';

const CreateProjectContactModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-project-contact').then(
		(e) => e.CreateProjectContactModal,
	),
);

export function CreateProjectContactButton({
	projectId,
}: {
	projectId: number;
}) {
	return (
		<Can I="create" a="ProjectMember">
			<CreateButton
				className="ml-5"
				onClick={() => NiceModal.show(CreateProjectContactModal, { projectId })}
			>
				Добавить контакт
			</CreateButton>
		</Can>
	);
}
