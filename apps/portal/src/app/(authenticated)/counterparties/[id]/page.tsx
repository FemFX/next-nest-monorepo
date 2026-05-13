import { counterpartiesService } from '@manage-easy/sdk/axios';
import { ScrollArea } from '@manage-easy/ui';
import type { Metadata } from 'next';

import { Card } from '@/components/ui/card';
import { CounterpartyPageInner } from './_components/inner';
import { CounterpartyNavBar } from './_components/nav-bar';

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

export default async function CounterpartyPage({ params }: { params: Params }) {
	const { id } = await params;
	const counterpartyId = Number(id);

	return (
		<>
			<CounterpartyNavBar counterpartyId={counterpartyId} />
			<Card
				view="raised"
				className="h-full overflow-hidden px-[24px] py-[20px]"
			>
				<ScrollArea className="h-full">
					<div className="flex flex-col gap-[24px]">
						<CounterpartyPageInner id={counterpartyId} />
					</div>
				</ScrollArea>
			</Card>
		</>
	);
}
