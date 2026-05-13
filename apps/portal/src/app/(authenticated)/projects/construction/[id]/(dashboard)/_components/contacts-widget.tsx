'use client';
import { Link } from '@/components/ui/link';
import { Table } from '@gravity-ui/uikit';
import { useGetProjectContacts } from '@manage-easy/sdk/hooks/projectContacts';
import { SingleWidget } from '@manage-easy/ui';
import { formatPhoneNumber } from '@manage-easy/utils';

export function ContactsWidget({
	projectId,
	className,
}: { projectId: number; className?: string }) {
	const { data: contacts } = useGetProjectContacts(projectId);

	return (
		<SingleWidget title="Контакты" className={className}>
			<Table
				data={contacts ?? []}
				columns={[
					{
						id: 'fullName',
						name: 'ФИО',
						template: ({ contact }) => (
							<Link href={`/contacts/${contact.id}`}>{contact.fullName}</Link>
						),
					},
					{
						id: 'phone',
						name: 'Телефон',
						template: ({ contact }) =>
							contact.phone ? (
								<Link href={`tel:${contact.phone}`}>
									{formatPhoneNumber(contact.phone)}
								</Link>
							) : undefined,
					},
					{
						id: 'email',
						name: 'Email',
						template: ({ contact }) => (
							<Link href={`mailto:${contact.email}`}>{contact.email}</Link>
						),
					},
					{
						id: 'comment',
						name: 'Примечание',
						template: ({ comment }) => comment,
					},
				]}
			/>
		</SingleWidget>
	);
}
