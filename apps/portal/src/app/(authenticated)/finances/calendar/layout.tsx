import { CreatePlanPaymentButton } from '@/app-configuration/create-buttons/create-plan-payment-button';
import { Layout } from '@/components/layout';
import { ViewSwitcherPanel } from '@/components/layout/nav-bar';
import { PlanPaymentType } from '@manage-easy/sdk/types';
import type { Metadata } from 'next';

export const metadata: Metadata = {
	title: 'Платежный календарь',
};

export default async function FinancesPaymentCalendarPage({
	calendar,
	table,
}: { calendar: React.ReactNode; table: React.ReactNode }) {
	return (
		<Layout
			navBar={{
				title: 'Платежный календарь',
				top: {
					right: (
						<>
							<CreatePlanPaymentButton type={PlanPaymentType.Income} />
							<CreatePlanPaymentButton type={PlanPaymentType.Outcome} />
						</>
					),
					viewSwitcher: ['calendar', 'table'],
				},
			}}
		>
			<div className="size-full relative flex flex-col rounded-[8px] bg-white px-[20px] py-[16px]">
				<ViewSwitcherPanel id="calendar" views={['calendar', 'table']}>
					{calendar}
				</ViewSwitcherPanel>
				<ViewSwitcherPanel
					id="table"
					views={['calendar', 'table']}
					className="flex flex-col overflow-hidden"
				>
					{table}
				</ViewSwitcherPanel>
			</div>
		</Layout>
	);
}
