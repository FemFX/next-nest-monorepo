import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { CreateProjectDocumentationForm } from '../forms/create-project-documentation-form';
import { BaseDialogWrapper } from './_base/base-dialog-wrapper';

export const CreateProjectDocumentationModal = NiceModal.create<{
	projectId: number;
}>(({ projectId }) => {
	const modal = useModal();

	return (
		<BaseDialogWrapper title="Новая проектная документация" size="m">
			<CreateProjectDocumentationForm
				projectId={projectId}
				onSuccess={modal.hide}
			/>
		</BaseDialogWrapper>
	);
});
