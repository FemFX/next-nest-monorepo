import { HeaderNavBar } from '@/components/layout/nav-bar/header';
import type { Metadata } from 'next';
import { SupplyPageInner } from '../_components/inner';

export const metadata: Metadata = {
	title: 'Аналитика по снабжению',
};

export default function SupplyPage() {
	return (
		<>
			<HeaderNavBar title="Аналитика по снабжению" />
			<SupplyPageInner />
		</>
	);
}
