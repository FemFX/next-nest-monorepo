import { financialAccountsService } from '@manage-easy/sdk/axios';
import type { Metadata } from 'next';

import { Card } from '@/components/ui/card';
import { BankAccountLayout } from './_components/_layout';
import { BankAccountPageInner } from './_components/inner';

type Params = Promise<{ id: string }>;

export async function generateMetadata({
	params,
}: {
	params: Params;
}): Promise<Metadata> {
	const { id } = await params;
	return financialAccountsService
		.getFinancialAccount(Number(id))
		.then(({ data: bankAccount }) => ({
			title: `${bankAccount.title} | Финансовый счет`,
		}))
		.catch(() => ({}));
}

export default async function BankAccountPage({ params }: { params: Params }) {
	const { id } = await params;
	const bankAccountId = Number(id);

	return (
		<BankAccountLayout accountId={bankAccountId}>
			<Card
				view="raised"
				className="flex flex-col gap-[24px] px-[24px] py-[20px]"
			>
				<BankAccountPageInner id={Number(id)} />
			</Card>
		</BankAccountLayout>
	);
}
