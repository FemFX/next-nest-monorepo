'use client';

import { BalanceChartWidget } from '@/app/(authenticated)/reports/(dashboard)/_components/widgets/balance-widget';
import { Card } from '@/components/ui/card';
import { Text } from '@gravity-ui/uikit';
import { ScrollArea } from '@manage-easy/ui';
import { FinanceChart } from '../../../analytics/_components/finance-pie-chart';
import { ProfitabilityTable } from './before-profit-table';
import { IndirectCosts } from './indirect-costs';
import { StagesTable } from './stages-table';
// import { FinanceBarChart } from '../../../analytics/_components/finance-bar-chart';

export const ProjectConstructionFinancesAnalyticsPageInner = ({
	projectId,
}: { projectId: number }) => {
	return (
		<div className="size-full flex flex-col gap-4">
			<Card view="raised" className="py-4">
				<div className="flex w-full flex-col justify-between gap-2 px-[20px] sm:flex-row sm:items-center">
					<Text variant="subheader-3">Аналитика</Text>
				</div>
			</Card>
			<ScrollArea className="size-full">
				<div className="size-full bg-white/70 px-[12px] py-[8px]">
					<div className="size-full overflow-hidden rounded-[12px]">
						<StagesTable projectId={projectId} />
					</div>
				</div>
				<div className="size-full mt-3 bg-white/70 px-[12px] py-[8px]">
					<div className="size-full overflow-hidden rounded-[12px]">
						<IndirectCosts projectId={projectId} />
					</div>
				</div>
				<div className="size-full mt-3 bg-white/70 px-[12px] py-[8px]">
					<div className="size-full overflow-hidden rounded-[12px]">
						<ProfitabilityTable projectId={projectId} />
					</div>
				</div>
				<div className="col-span-2 mt-5 grid gap-3 sm:gap-1.5">
					<BalanceChartWidget projectId={projectId} />

					{/* <IncomesAndOutcomesWidget projectId={projectId} /> */}
					{/* <IncomesWidget projectId={projectId} />
					<OutcomesWidget projectId={projectId} /> */}
				</div>
				<div className="mt-5 min-h-[300px] w-full">
					<FinanceChart projectId={projectId} />
				</div>
				{/* <div className="mt-5 flex w-full gap-2">
				<div className="min-h-[300px] w-full">
					<FinanceChart projectId={projectId} />
				</div>
				<div className="min-h-[300px] w-full">
					<FinanceBarChart projectId={projectId} />
				</div>
				</div> */}
			</ScrollArea>
		</div>
	);
};
