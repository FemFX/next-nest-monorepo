import { counterpartiesService } from '@manage-easy/sdk/axios';
import type { Metadata } from 'next';

import { CounterpartyContactsDataTable } from '@/app-configuration/data-tables/counterparty-contacts';

import { CreateContactOnCounterpartyButton } from '@/app-configuration/create-buttons/create-contact-on-counterparty-button';
import { CounterpartyNavBar } from '../_components/nav-bar';

type Params = Promise<{ id: string }>;

export async function generateMetadata({
	params,
}: {
	params: Params;
}): Promise<Metadata> {
	const { id } = await params;
	return counterpartiesService
		.getCounterparty(Number(id))
		.then(({ data: counterparty }) => ({
			title: `${counterparty.title} | Контрагент`,
		}))
		.catch(() => ({}));
}

export default async function CounterpartyContactsPage({
	params,
}: {
	params: Params;
}) {
	const { id } = await params;
	const counterpartyId = Number(id);

	return (
		<>
			<CounterpartyNavBar
				counterpartyId={counterpartyId}
				selectedTab="contacts"
				topRight={
					<CreateContactOnCounterpartyButton counterpartyId={counterpartyId} />
				}
			/>
			<CounterpartyContactsDataTable counterpartyId={counterpartyId} />
		</>
	);
}
