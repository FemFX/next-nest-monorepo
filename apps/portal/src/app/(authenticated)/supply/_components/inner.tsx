'use client';
import { Text } from '@gravity-ui/uikit';
import { Tabs } from '@gravity-ui/uikit/legacy';
import { ScrollArea, Show } from '@manage-easy/ui';
import { useQueryState } from 'nuqs';
import { parseAsStringLiteral } from 'nuqs/server';
import { DeliveryPlanSchedule } from '../../projects/construction/[id]/supply/(dashboard)/_components/delivery-plan-schedule';
import { ResourceTypes } from '../../projects/construction/[id]/supply/(dashboard)/_components/resource-types';
import { DeliveryCalendar } from './calendar';

type Tab = 'calendar' | 'schedule';

export const SupplyPageInner = () => {
	const [tab, setTab] = useQueryState(
		'view',
		parseAsStringLiteral(['calendar', 'schedule']).withDefault('calendar'),
	);
	return (
		<div className="size-full flex flex-col gap-6 rounded-lg bg-white p-6">
			<Tabs
				activeTab={tab}
				onSelectTab={(e) => setTimeout(() => setTab(e as Tab), 0)}
				items={[
					{ id: 'calendar', title: 'Календарь' },
					{ id: 'schedule', title: 'График' },
				]}
			/>

			<Show when={tab === 'calendar'}>
				<ScrollArea className="h-[600px]!">
					<DeliveryCalendar />
				</ScrollArea>
			</Show>

			<Show when={tab === 'schedule'}>
				<ScrollArea className="h-[600px]!">
					<Text variant="subheader-3">График плана поставки</Text>
					<DeliveryPlanSchedule />
					<div className="flex flex-col gap-6">
						<Text variant="subheader-3">
							В доставке/Доставлено/Всего по типам ресурсов
						</Text>
						<ResourceTypes />
					</div>
				</ScrollArea>
			</Show>
		</div>
	);
};
