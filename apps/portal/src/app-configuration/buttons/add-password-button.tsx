'use client';
import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { Button } from '@gravity-ui/uikit';

const AddPasswordDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/add-password').then(
		(e) => e.AddPasswordDialog,
	),
);

export function AddPasswordButton({ userId }: { userId: number }) {
	return (
		<Button
			onClick={() => NiceModal.show(AddPasswordDialog, { userId })}
			className="w-fit"
		>
			Добавить пароль
		</Button>
	);
}
