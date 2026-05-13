'use client';

import NiceModal from '@ebay/nice-modal-react';
import type { ButtonSize } from '@gravity-ui/uikit';
import type { WorkEntity } from '@manage-easy/sdk/types';

import { CreateButton } from '@/components/ui/create-button';
import Can from '@/lib/casl/components/can';
import { dynamicComponent } from '@/utils/dynamic-component';

const CreateWorkModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-work').then(
		(e) => e.CreateWorkModal,
	),
);

export function CreateWorkButton({
	isFlat,
	onSuccess,
	size,
}: {
	isFlat?: boolean;
	onSuccess?: (data?: WorkEntity) => void;
	size?: ButtonSize;
}) {
	return (
		<Can I="create" a="Work">
			<CreateButton
				size={size ?? 'l'}
				view={isFlat ? 'flat-action' : 'action'}
				onClick={() => NiceModal.show(CreateWorkModal, { onSuccess })}
			>
				Новая Работа
			</CreateButton>
		</Can>
	);
}
