import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { Modal } from '@gravity-ui/uikit';

import { CreateProjectWorkForm as CreateProjectWorkFormInProgress } from '@/app/(authenticated)/projects/construction/[id]/estimate/_estimate-editor-in-progress/modals/create-project-work-form';
import { CreateProjectWorkForm } from '@/app/(authenticated)/projects/construction/[id]/estimate/_estimate-editor/modals/create-project-work-form';
import { Show } from '@manage-easy/gravity-ui-extended';

export const CreateProjectWorkDialog = NiceModal.create<{
	stageId: number;
	projectId: number;
	order?: number;
	inProgress?: boolean;
}>(({ stageId, projectId, order, inProgress }) => {
	const modal = useModal();
	return (
		<Modal
			open={modal.visible}
			onClose={modal.hide}
			contentClassName="w-[1200px]! rounded-[16px]! 2xl:w-[1500px]!"
		>
			<Show when={!inProgress}>
				<CreateProjectWorkForm
					stageId={stageId}
					projectId={projectId}
					order={order}
					onSuccess={modal.hide}
				/>
			</Show>
			<Show when={inProgress}>
				<CreateProjectWorkFormInProgress
					stageId={stageId}
					projectId={projectId}
					order={order}
					onSuccess={modal.hide}
				/>
			</Show>
		</Modal>
	);
});
