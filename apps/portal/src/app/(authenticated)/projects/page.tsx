import { HeaderNavBar } from '@/components/layout/nav-bar/header';
import type { Metadata } from 'next';

export const metadata: Metadata = {
	title: 'CRM - обзор',
};

export default function ConstructionDashboardPage() {
	return (
		<>
			<HeaderNavBar title="Проекты - обзор" />
			Проекты - обзор
		</>
	);
}
