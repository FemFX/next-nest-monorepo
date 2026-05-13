import type { Metadata } from 'next';
import { ProfileNavBar } from '../_components/profile-navbar';

import { routes } from '@/lib/routes';
import { ProfileSecurityInnerPage } from './_inner';

export const metadata: Metadata = {
	title: 'Безопасность | Мой профиль',
};

export default async function ProfileSecurityPage() {
	return (
		<>
			<ProfileNavBar selectedTab="security" pathname={routes.security} />
			<ProfileSecurityInnerPage />
		</>
	);
}
