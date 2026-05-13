import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { ProjectDocumentationFileEntity } from '@manage-easy/sdk/types';
import { UpdateProjectDocumentationForm } from '../forms/update-project-documentation-form';
import { BaseDialogWrapper } from './_base/base-dialog-wrapper';

export const UpdateProjectDocumentationModal = NiceModal.create<{
	projectId: number;
	initial: ProjectDocumentationFileEntity;
	documentationId: number;
}>(({ projectId, initial, documentationId }) => {
	const modal = useModal();

	return (
		<BaseDialogWrapper size="m" title="Редактировать проектную документацию">
			<UpdateProjectDocumentationForm
				id={documentationId}
				initial={initial}
				projectId={projectId}
				onSuccess={modal.hide}
			/>
		</BaseDialogWrapper>
	);
});
