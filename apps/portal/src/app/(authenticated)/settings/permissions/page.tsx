import type { Metadata } from 'next';
import { PermissionsTable } from './_table';

export const metadata: Metadata = {
	title: 'Доступы и разрешения',
};

export default async function PermissionsPage() {
	return <PermissionsTable />;
}
