import { contactsService } from '@manage-easy/sdk/axios';
import type { Metadata } from 'next';

// import { ContactNavBar } from '@/app/(authenticated)/contacts/[id]/_components/contact-nav-bar';
import { ContactAuditTrailsTab } from '@/app/(authenticated)/contacts/[id]/audit-trails/_inner';
import { routes } from '@/lib/routes';
import { ScrollArea } from '@manage-easy/ui';

type Params = Promise<{ id: string }>;

export async function generateMetadata({
	params,
}: {
	params: Params;
}): Promise<Metadata> {
	const { id } = await params;
	return contactsService
		.getContact(Number(id))
		.then(({ data: contact }) => ({
			title: `${contact.title} | История взаимодействия`,
		}))
		.catch(() => ({}));
}

export default async function ContactAuditTrailsPage({
	params,
}: {
	params: Params;
}) {
	const { id } = await params;
	const contactId = Number(id);
	const pathname = routes.contactAuditTrails(id);
	return (
		<>
			{/*<ContactNavBar*/}
			{/*	pathname={pathname}*/}
			{/*	selectedTab="audit-trails"*/}
			{/*	contactId={contactId}*/}
			{/*/>*/}
			<ScrollArea className="h-full">
				<div className="flex h-full flex-col gap-[24px] rounded-[12px] bg-white px-[24px] py-[20px]">
					<ContactAuditTrailsTab contactId={contactId} />
				</div>
			</ScrollArea>
		</>
	);
}
