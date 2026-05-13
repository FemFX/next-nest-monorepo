import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { Xmark } from '@gravity-ui/icons';
import { Button, Divider, Icon, Modal, Text } from '@gravity-ui/uikit';
import { useForm } from '@manage-easy/hook-forms';
import { CreateSupplyRequestForm } from '../forms/create-supply-request-form';
import { ProjectsList } from '../lists/projects-list';

export const CreateSupplyRequestModal = NiceModal.create<{
	projectId?: number;
	onSuccess?: () => void;
}>(({ projectId: initialProjectId, onSuccess }) => {
	const modal = useModal();
	const form = useForm<{ projectId: number | undefined }>({
		mode: 'onChange',
		defaultValues: { projectId: initialProjectId },
	});
	const projectId = form.watch('projectId');
	function onClose() {
		form.reset();
		return modal.hide();
	}
	return (
		<Modal
			contentClassName="min-w-[800px]"
			open={modal.visible}
			onClose={onClose}
			onOutsideClick={onClose}
		>
			{!projectId ? (
				<ProjectsList name="projectId" control={form.control} />
			) : (
				<>
					<div className="flex items-center justify-between p-[24px] py-[16px]">
						<Text variant="subheader-3">Новая заявка</Text>
						<Button onClick={onClose}>
							<Icon data={Xmark} />
						</Button>
					</div>
					<Divider />
					<div className="p-[24px] pt-[16px]">
						<CreateSupplyRequestForm
							projectId={projectId}
							onSuccess={async () => {
								onSuccess?.();
								onClose();
							}}
						/>
					</div>
				</>
			)}
		</Modal>
	);
});
