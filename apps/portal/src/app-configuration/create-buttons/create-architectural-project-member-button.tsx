'use client';

import NiceModal from '@ebay/nice-modal-react';

import { CreateButton } from '@/components/ui/create-button';
import Can from '@/lib/casl/components/can';
import { dynamicComponent } from '@/utils/dynamic-component';

const CreateArchitecturalProjectMemberModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-architectural-project-member').then(
		(e) => e.CreateArchitecturalProjectMemberModal,
	),
);

export function CreateArchitecturalProjectMemberButton({
	architecturalProjectId,
}: {
	architecturalProjectId: number;
}) {
	return (
		<Can I="create" a="ProjectMember">
			<CreateButton
				className="ml-5"
				onClick={() =>
					NiceModal.show(CreateArchitecturalProjectMemberModal, {
						architecturalProjectId,
					})
				}
			>
				Добавить участника
			</CreateButton>
		</Can>
	);
}
