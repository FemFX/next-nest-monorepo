import NiceModal, { useModal } from '@ebay/nice-modal-react';
import type { UnitMeasureEntity } from '@manage-easy/sdk/types';

import { CreateUnitMeasureForm } from '@/app-configuration/forms/create-unit-measure-form';
import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';

export const CreateUnitMeasureModal = NiceModal.create<{
	onSuccess?: (data?: UnitMeasureEntity) => void;
}>(({ onSuccess }) => {
	const modal = useModal();

	return (
		<BaseDialogWrapper title="Новая единица измерения" size="s">
			<CreateUnitMeasureForm
				onSuccess={async (data) => {
					onSuccess?.(data);
					await modal.hide();
				}}
			/>
		</BaseDialogWrapper>
	);
});
