import { ContactNavBar } from '@/app/(authenticated)/contacts/[id]/_components/contact-nav-bar';
import { Card } from '@/components/ui/card';
import { routes } from '@/lib/routes';
import { contactsService } from '@manage-easy/sdk/axios';
import { ScrollArea } from '@manage-easy/ui';
import type { Metadata } from 'next';
import { NotesTab } from './_inner';

type Params = Promise<{ id: string }>;

export async function generateMetadata({
	params,
}: {
	params: Params;
}): Promise<Metadata> {
	const { id } = await params;
	return contactsService
		.getContact(Number(id))
		.then(({ data: contact }) => ({ title: `${contact.title} | Заметки` }))
		.catch(() => ({}));
}

export default async function ContactNotesPage({ params }: { params: Params }) {
	const { id } = await params;
	const contactId = Number(id);

	return (
		<>
			<ContactNavBar
				pathname={routes.contactNotes(id)}
				selectedTab="notes"
				contactId={contactId}
			/>
			<Card view="raised" className="px-[24px] py-[20px]">
				<ScrollArea className="h-full">
					<NotesTab contactId={contactId} />
				</ScrollArea>
			</Card>
		</>
	);
}
