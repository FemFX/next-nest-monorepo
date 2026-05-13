import { routes } from '@/lib/routes';
import { ScrollArea } from '@manage-easy/ui';
import type { Metadata } from 'next';
import { LinkedAccounts } from '../_components/linked-accounts';
import { ProfileNavBar } from '../_components/profile-navbar';

export const metadata: Metadata = {
	title: 'Связанные аккаунты | Мой профиль',
};

export default async function ProfileLinkedAccountsPage() {
	return (
		<>
			<ProfileNavBar
				selectedTab="linked-accounts"
				pathname={routes.linkedAccounts}
			/>
			<ScrollArea className="h-full">
				<LinkedAccounts />
			</ScrollArea>
		</>
	);
}
