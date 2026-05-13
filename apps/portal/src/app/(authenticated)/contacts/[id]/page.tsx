import { CreateTaskButton } from '@/app-configuration/create-buttons/create-task-button';
import { ContactNavBar } from '@/app/(authenticated)/contacts/[id]/_components/contact-nav-bar';
import { OverviewTab } from '@/app/(authenticated)/contacts/[id]/_components/overview-tab';
import { Card } from '@/components/ui/card';
import { routes } from '@/lib/routes';
import { contactsService } from '@manage-easy/sdk/axios';
import { TaskableEntity } from '@manage-easy/sdk/types';
import { ScrollArea } from '@manage-easy/ui';
import type { Metadata } from 'next';

type Params = Promise<{ id: string }>;

export async function generateMetadata({
	params,
}: {
	params: Params;
}): Promise<Metadata> {
	const { id } = await params;
	return contactsService
		.getContact(Number(id))
		.then(({ data: contact }) => ({ title: `${contact.title} | Контакты` }))
		.catch(() => ({}));
}

export default async function ContactPage({ params }: { params: Params }) {
	const { id } = await params;
	const contactId = Number(id);

	return (
		<>
			<ContactNavBar
				contactId={contactId}
				pathname={routes.contact(id)}
				top={{
					right: (
						<CreateTaskButton
							entity={{
								entityType: TaskableEntity.Contact,
								entityId: contactId,
							}}
						/>
					),
				}}
			/>
			<Card
				view="raised"
				className="h-full overflow-hidden px-[24px] py-[20px]"
			>
				<ScrollArea className="h-full">
					<OverviewTab contactId={contactId} />
				</ScrollArea>
			</Card>
		</>
	);
}
