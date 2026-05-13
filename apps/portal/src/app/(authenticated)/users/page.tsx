import type { Metadata } from 'next';

import { CreateUserButton } from '@/app-configuration/create-buttons/create-user-button';
import { UsersDataTable } from '@/app-configuration/data-tables/users';
import { Layout } from '@/components/layout';

export const metadata: Metadata = {
	title: 'Пользователи',
};

export default function UsersPage() {
	return (
		<Layout
			navBar={{
				title: 'Пользователи',
				top: {
					right: <CreateUserButton />,
					search: true,
				},
			}}
		>
			<UsersDataTable />
		</Layout>
	);
}
