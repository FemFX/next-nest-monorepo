import { ScrollArea } from '@manage-easy/ui';
import type { Metadata } from 'next';

import { routes } from '@/lib/routes';
import { ProfileNavBar } from '../_components/profile-navbar';
import { UserSessions } from '../_components/user-sessions';

export const metadata: Metadata = {
	title: 'Активные сессии | Мой профиль',
};

export default async function ProfileActiveSessionsPage() {
	const pathname = routes.activeSessions;

	return (
		<>
			<ProfileNavBar selectedTab="active-sessions" pathname={pathname} />
			<ScrollArea className="h-full">
				<div className="flex flex-col gap-[12px]">
					<UserSessions />
				</div>
			</ScrollArea>
		</>
	);
}
