'use client';
import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { Button } from '@gravity-ui/uikit';

const ChangePasswordDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/change-password').then(
		(e) => e.ChangePasswordDialog,
	),
);

export function ChangePasswordButton({ userId }: { userId: number }) {
	return (
		<Button
			onClick={() => NiceModal.show(ChangePasswordDialog, { userId })}
			className="w-fit"
		>
			Сменить пароль
		</Button>
	);
}
