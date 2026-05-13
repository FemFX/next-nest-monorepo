import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';
import { ProjectIssueType } from '@manage-easy/sdk/types';
import { CreateProjectIssueForm } from '../forms/create-project-issue-form';

export const CreateProjectIssueModal = NiceModal.create(
	({
		projectId,
		type,
		workId,
	}: { workId?: number; projectId: number; type: ProjectIssueType }) => {
		const modal = useModal();
		return (
			<BaseDialogWrapper
				title={
					type === ProjectIssueType.Defect
						? 'Новый дефект'
						: 'Новое предписание'
				}
			>
				<CreateProjectIssueForm
					type={type}
					projectId={projectId}
					workId={workId}
					onSuccess={modal.hide}
				/>
			</BaseDialogWrapper>
		);
	},
);
