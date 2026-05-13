import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { CreateSupplyOrderForm } from '@/app-configuration/forms/create-supply-order-form';
import { Xmark } from '@gravity-ui/icons';
import { Button, Divider, Icon, Modal, Text } from '@gravity-ui/uikit';
import { ProjectResourceEntity } from '@manage-easy/sdk/types';

export const CreateSupplyOrderModal = NiceModal.create<{
	projectId: number;
	initialResources?: ProjectResourceEntity[];
	resources: ProjectResourceEntity[];
	onSuccess?: () => void;
}>(({ projectId, initialResources, resources, onSuccess }) => {
	const modal = useModal();

	return (
		<Modal
			contentClassName="min-w-[800px]"
			open={modal.visible}
			onOutsideClick={modal.hide}
			onClose={modal.hide}
		>
			<div className="flex items-center justify-between p-[24px] py-[16px]">
				<Text variant="subheader-3">Новый заказ</Text>
				<Button onClick={modal.hide}>
					<Icon data={Xmark} />
				</Button>
			</div>
			<Divider />
			<div className="p-[24px] pt-[16px]">
				<CreateSupplyOrderForm
					projectId={projectId}
					initialResources={initialResources}
					resources={resources}
					onSuccess={async () => {
						onSuccess?.();
						await modal.hide();
					}}
				/>
			</div>
		</Modal>
	);
});
