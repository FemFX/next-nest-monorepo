import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { Modal } from '@gravity-ui/uikit';

import { CreateProjectStageForm as CreateProjectStageFormInProgress } from '@/app/(authenticated)/projects/construction/[id]/estimate/_estimate-editor-in-progress/modals/create-project-stage-form';
import { CreateProjectStageForm } from '@/app/(authenticated)/projects/construction/[id]/estimate/_estimate-editor/modals/create-project-stage-form';
import { Show } from '@manage-easy/gravity-ui-extended';

export const CreateProjectStageDialog = NiceModal.create<{
	projectId: number;
	inProgress?: boolean;
}>(({ projectId, inProgress }) => {
	const modal = useModal();
	return (
		<Modal
			open={modal.visible}
			onClose={modal.hide}
			contentClassName="w-[1200px]! 2xl:w-[1500px]! rounded-[16px]! max-h-[calc(100vh-20px*2)]"
		>
			<Show when={!inProgress}>
				<CreateProjectStageForm projectId={projectId} onSuccess={modal.hide} />
			</Show>
			<Show when={inProgress}>
				<CreateProjectStageFormInProgress
					projectId={projectId}
					onSuccess={modal.hide}
				/>
			</Show>
		</Modal>
	);
});
