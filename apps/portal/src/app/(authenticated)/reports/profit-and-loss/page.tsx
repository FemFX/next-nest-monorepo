import { Layout } from '@/components/layout';
import type { Metadata } from 'next';
import { SelectYear } from './_select-year';
import { ProfitAndLossTable } from './_table';

export const metadata: Metadata = {
	title: 'Прибыли и убытки',
};

export default async function FinancesReportsProfitAndLossPage() {
	return (
		<Layout
			navBar={{
				title: 'Прибыли и убытки',
				top: {
					right: <SelectYear />,
				},
			}}
		>
			<ProfitAndLossTable />
		</Layout>
	);
}
