'use client';

import { TasksWidget } from '@/app-configuration/widgets/tasks-widget';
import { BalanceChartWidget } from '@/app/(authenticated)/reports/(dashboard)/_components/widgets/balance-widget';
import { IncomesWidget } from '@/app/(authenticated)/reports/(dashboard)/_components/widgets/incomes';
import { OutcomesWidget } from '@/app/(authenticated)/reports/(dashboard)/_components/widgets/outcomes';
import { ProfitAndLossTableByProject } from '@/app/(authenticated)/reports/profit-and-loss/_table-by-project';
import { Card } from '@/components/ui/card';
import { Tabs } from '@gravity-ui/uikit/legacy';
import { TaskableEntity } from '@manage-easy/sdk/types';
import { ScrollArea, Show } from '@manage-easy/ui';
import { useQueryState } from 'nuqs';
import { parseAsStringEnum } from 'nuqs/server';
import { ProjectPaymentsWidget } from '../../(dashboard)/_components/project-payments';
import { TaskChart } from '../../(dashboard)/_components/task-chart';
import { FinanceChart } from './finance-pie-chart';

export const ProjectAnalyticsInner = ({ projectId }: { projectId: number }) => {
	const [tab, setTab] = useQueryState(
		'view',
		parseAsStringEnum(['dashboard', 'finances']).withDefault('dashboard'),
	);
	return (
		<ScrollArea className="size-full">
			<div className="w-full bg-white/70 px-[12px] py-[8px]">
				<div className="size-full overflow-hidden rounded-[12px]">
					<Card view="raised" className="my-2">
						<Tabs
							activeTab={tab}
							onSelectTab={(e) => setTab(e as 'dashboard' | 'finances')}
							items={[
								{ title: 'Основное', id: 'dashboard' },
								{ title: 'Отчет о ПиУ', id: 'finances' },
							]}
						/>
					</Card>
					<Show when={tab === 'dashboard'}>
						<div className="grid w-full gap-[32px] sm:grid-cols-2">
							<TasksWidget
								entity={{
									entityId: projectId,
									entityType: TaskableEntity.Project,
								}}
							/>

							<ProjectPaymentsWidget projectId={projectId} />

							<div className="min-h-[300px]">
								<TaskChart
									entity={{
										entityId: projectId,
										entityType: TaskableEntity.Project,
									}}
								/>
							</div>

							{/* <div className="min-h-[300px]">
         <WorkChart projectId={projectId} />
       </div> */}

							<div className="min-h-[300px]">
								<FinanceChart projectId={projectId} />
							</div>

							<div className="col-span-2 grid gap-3 sm:grid-cols-3 sm:gap-0">
								<BalanceChartWidget projectId={projectId} />
								<IncomesWidget projectId={projectId} />
								<OutcomesWidget projectId={projectId} />
							</div>
						</div>
					</Show>
					<Show when={tab === 'finances'}>
						<div className="grid">
							<ProfitAndLossTableByProject projectId={projectId} />
						</div>
					</Show>
				</div>
			</div>
		</ScrollArea>
	);
};
