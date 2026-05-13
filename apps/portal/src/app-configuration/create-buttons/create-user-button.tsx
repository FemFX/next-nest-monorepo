'use client';

import NiceModal from '@ebay/nice-modal-react';
import type { ButtonSize } from '@gravity-ui/uikit';
import type { UserEntity } from '@manage-easy/sdk/types';

import { CreateButton } from '@/components/ui/create-button';
import Can from '@/lib/casl/components/can';
import { dynamicComponent } from '@/utils/dynamic-component';

const CreateUserModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-user').then(
		(e) => e.CreateUserModal,
	),
);

export function CreateUserButton({
	isFlat,
	onSuccess,
	size,
}: {
	isFlat?: boolean;
	onSuccess?: (data?: UserEntity) => void;
	size?: ButtonSize;
}) {
	return (
		<Can I="create" a="User">
			<CreateButton
				size={size ?? 'l'}
				view={isFlat ? 'flat-action' : 'action'}
				onClick={() => NiceModal.show(CreateUserModal, { onSuccess })}
			>
				Новый пользователь
			</CreateButton>
		</Can>
	);
}
