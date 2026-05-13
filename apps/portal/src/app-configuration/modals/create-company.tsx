import NiceModal, { useModal } from '@ebay/nice-modal-react';

import { CreateCompanyForm } from '@/app-configuration/forms/create-company-form';
import { BaseDialogWrapper } from '@/app-configuration/modals/_base/base-dialog-wrapper';
import { CompanyLegalEntity } from '@manage-easy/sdk/types';

export const CreateCompanyModal = NiceModal.create<{
	onSuccess?: (data?: CompanyLegalEntity) => void;
}>(({ onSuccess }) => {
	const modal = useModal();

	return (
		<BaseDialogWrapper title="Новое юридическое лицо компании">
			<CreateCompanyForm
				onSuccess={async (data) => {
					await modal.hide();
					onSuccess?.(data);
				}}
			/>
		</BaseDialogWrapper>
	);
});
