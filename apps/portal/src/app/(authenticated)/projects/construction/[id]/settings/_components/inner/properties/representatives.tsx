import { Link } from '@gravity-ui/uikit';
import { EmptyColumnSymbol } from '@manage-easy/data-table';
import { useGetProjectContacts } from '@manage-easy/sdk/hooks/projectContacts';
import { formatPhoneNumber } from '@manage-easy/utils';

export function ProjectRepresentatives({
	projectId,
}: {
	projectId: number;
}) {
	const { data } = useGetProjectContacts(projectId);
	const contacts = data ?? [];
	if (contacts.length === 0) {
		return EmptyColumnSymbol;
	}
	return (
		<ul className="flex flex-col gap-1.5">
			{contacts.map((contact) => (
				<li key={contact.contact.id} className="flex items-center gap-2">
					<span>
						{contact.contact.title}
						{contact.comment ? ` (${contact.comment})` : ''}
					</span>
					{contact.contact.phone ? (
						<Link href={`tel:${contact.contact.phone}`}>
							{formatPhoneNumber(contact.contact.phone)}
						</Link>
					) : null}
				</li>
			))}
		</ul>
	);
}
