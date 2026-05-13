'use client';

import NiceModal from '@ebay/nice-modal-react';

import { CreateButton } from '@/components/ui/create-button';
import { dynamicComponent } from '@/utils/dynamic-component';
import { ProjectIssueType } from '@manage-easy/sdk/types';

const CreateProjectIssueModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-project-issue').then(
		(e) => e.CreateProjectIssueModal,
	),
);

export function CreateProjectIssueButton({
	projectId,
	workId,
	type,
}: {
	projectId: number;
	workId?: number;
	type: ProjectIssueType;
}) {
	return (
		<CreateButton
			className="w-full!"
			onClick={() =>
				NiceModal.show(CreateProjectIssueModal, { projectId, workId, type })
			}
		>
			{type === ProjectIssueType.Defect ? 'Новый дефект' : 'Новое предписание '}
		</CreateButton>
	);
}
