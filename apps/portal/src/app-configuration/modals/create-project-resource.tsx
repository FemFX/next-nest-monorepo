import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { Modal } from '@gravity-ui/uikit';

import { CreateProjectResourceForm as CreateProjectResourceFormInProgress } from '@/app/(authenticated)/projects/construction/[id]/estimate/_estimate-editor-in-progress/modals/create-project-resource-form';
import { CreateProjectResourceForm } from '@/app/(authenticated)/projects/construction/[id]/estimate/_estimate-editor/modals/create-project-resource-form';
import { Show } from '@manage-easy/gravity-ui-extended';

export const CreateProjectResourceDialog = NiceModal.create<{
	workId: number;
	projectId: number;
	inProgress?: boolean;
}>(({ workId, projectId, inProgress }) => {
	const modal = useModal();
	return (
		<Modal
			open={modal.visible}
			onClose={modal.hide}
			contentClassName="w-[1200px]! 2xl:w-[1500px]! rounded-[16px]!"
		>
			<Show when={!inProgress}>
				<CreateProjectResourceForm
					projectId={projectId}
					workId={workId}
					onSuccess={modal.hide}
				/>
			</Show>
			<Show when={inProgress}>
				<CreateProjectResourceFormInProgress
					projectId={projectId}
					workId={workId}
					onSuccess={modal.hide}
				/>
			</Show>
		</Modal>
	);
});
