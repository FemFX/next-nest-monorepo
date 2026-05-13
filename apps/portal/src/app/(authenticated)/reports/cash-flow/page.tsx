import { SelectYear } from '@/app/(authenticated)/reports/cash-flow/_select-year';
import { Layout } from '@/components/layout';
import type { Metadata } from 'next';
import { CashFlowTable } from './_table';

export const metadata: Metadata = {
	title: 'Движение денежных средств',
};

export default async function FinancesReportsCashFlowPage() {
	return (
		<Layout
			navBar={{
				title: 'Движение денежных средств',
				top: {
					right: <SelectYear />,
				},
			}}
		>
			<CashFlowTable />
		</Layout>
	);
}
