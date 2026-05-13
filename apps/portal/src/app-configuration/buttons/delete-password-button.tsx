'use client';
import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { Button } from '@gravity-ui/uikit';

const DeletePasswordDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/delete-password').then(
		(e) => e.DeletePasswordDialog,
	),
);

export function DeletePasswordButton({ userId }: { userId: number }) {
	return (
		<Button
			onClick={() => NiceModal.show(DeletePasswordDialog, { userId })}
			className="w-fit"
		>
			Удалить пароль
		</Button>
	);
}
