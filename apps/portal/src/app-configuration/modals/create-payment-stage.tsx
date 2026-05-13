import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { DialogWrapper } from '@/components/ui/dialogs/dialog-wrapper';
import { useForm } from '@manage-easy/hook-forms';
import { CreatePaymentStageForm } from '../forms/create-payment-stage-form';

export const CreatePaymentStageModal = NiceModal.create<{
	projectId?: number;
	architecturalProjectId?: number;
}>(({ projectId, architecturalProjectId }) => {
	const modal = useModal();
	const form = useForm<{ id: number | null }>({
		mode: 'onChange',
		defaultValues: { id: null },
	});
	const id = form.watch('id');

	return (
		<DialogWrapper
			isOpen={modal.visible}
			title="Новый этап оплаты"
			onClose={async () => {
				form.setValue('id', null);
				await modal.hide();
			}}
			size="m"
		>
			<CreatePaymentStageForm
				onSuccess={async () => {
					form.setValue('id', null);
					await modal.hide();
				}}
				projectId={projectId}
				architecturalProjectId={architecturalProjectId}
			/>
		</DialogWrapper>
	);
});
