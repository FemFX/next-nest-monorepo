'use client';

import { useSignOut } from '@/hooks/api/use-sign-out';
import { SidebarMenuButton } from '@manage-easy/ui';
import { LogOutIcon } from 'lucide-react';

export function FooterSignIutButton() {
	const { mutateAsync: signOut } = useSignOut();

	return (
		<SidebarMenuButton
			onClick={() => {
				void signOut(null as never);
			}}
		>
			<LogOutIcon size={18} />
			Выйти
		</SidebarMenuButton>
	);
}
