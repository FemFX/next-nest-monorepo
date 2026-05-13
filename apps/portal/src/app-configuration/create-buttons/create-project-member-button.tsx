'use client';

import NiceModal from '@ebay/nice-modal-react';

import { CreateButton } from '@/components/ui/create-button';
import Can from '@/lib/casl/components/can';
import { dynamicComponent } from '@/utils/dynamic-component';

const CreateProjectMemberModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-project-member').then(
		(e) => e.CreateProjectMemberModal,
	),
);

export function CreateProjectMemberButton({
	projectId,
}: {
	projectId: number;
}) {
	return (
		<Can I="create" a="ProjectMember">
			<CreateButton
				onClick={() => NiceModal.show(CreateProjectMemberModal, { projectId })}
			>
				Добавить участника
			</CreateButton>
		</Can>
	);
}
