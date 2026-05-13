'use client';

import NiceModal from '@ebay/nice-modal-react';

import { CreateButton } from '@/components/ui/create-button';
import { dynamicComponent } from '@/utils/dynamic-component';
import { CompanyLegalEntity } from '@manage-easy/sdk/types';

// import Can from '@/lib/casl/components/can';

const CreateCompanyModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-company').then(
		(e) => e.CreateCompanyModal,
	),
);

export function CreateCompanyButton({
	onSuccess,
	isFlat,
}: { onSuccess?: (data?: CompanyLegalEntity) => void; isFlat?: boolean }) {
	return (
		//TODO
		// <Can I="create" a="Company">
		// </Can>
		<CreateButton
			view={isFlat ? 'flat-action' : 'action'}
			onClick={() => NiceModal.show(CreateCompanyModal, { onSuccess })}
		>
			Новое юр. лицо
		</CreateButton>
	);
}
