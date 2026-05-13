import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { CreateSupplyOrderForm } from '@/app-configuration/forms/create-supply-order-form';
import { Xmark } from '@gravity-ui/icons';
import { Button, Divider, Icon, Loader, Modal, Text } from '@gravity-ui/uikit';
import { Overlay } from '@manage-easy/gravity-ui-extended';
import { useForm } from '@manage-easy/hook-forms';
import { useGetProjectResources } from '@manage-easy/sdk/hooks/projectsResources';
import { ProjectsList } from '../lists/projects-list';

export const CreateBaseSupplyOrderModal = NiceModal.create<{
	projectId?: number;

	onSuccess?: () => void;
}>(({ projectId: initialProjectId, onSuccess }) => {
	const modal = useModal();
	const form = useForm<{ projectId: number | undefined }>({
		mode: 'onChange',
		defaultValues: { projectId: initialProjectId },
	});
	const projectId = form.watch('projectId');
	const { data, isLoading } = useGetProjectResources(
		{ projectId: projectId },
		{
			query: {
				enabled: !!projectId,
			},
		},
	);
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
						<Text variant="subheader-3">Новый заказ</Text>
						<Button onClick={onClose}>
							<Icon data={Xmark} />
						</Button>
					</div>
					<Divider />
					<div className="p-[24px] pt-[16px]">
						{data && (
							<CreateSupplyOrderForm
								projectId={projectId}
								initialResources={[]}
								resources={data}
								onSuccess={async () => {
									onSuccess?.();
									onClose();
								}}
							/>
						)}
						<Overlay visible={isLoading}>
							<Loader size="l" />
						</Overlay>
					</div>
				</>
			)}
		</Modal>
	);
});
