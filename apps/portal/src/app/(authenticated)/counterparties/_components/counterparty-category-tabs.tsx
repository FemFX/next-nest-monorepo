'use client';
import { Tabs } from '@gravity-ui/uikit/legacy';
import { CounterpartyCategory } from '@manage-easy/sdk/types';
import { useQueryState } from 'nuqs';
import { parseAsStringEnum } from 'nuqs/server';

export const CounterpartyCategoryTabs = () => {
	const [tab, setTab] = useQueryState(
		'view',
		parseAsStringEnum([
			...Object.values(CounterpartyCategory).map((value) =>
				value.toLowerCase(),
			),
			'all',
		]).withDefault('all'),
	);

	return (
		<Tabs
			activeTab={tab}
			onSelectTab={(e) => setTab(e as CounterpartyCategory | 'all')}
			items={[
				{ id: 'all', title: 'Все' },
				{ id: CounterpartyCategory.Client.toLowerCase(), title: 'Клиенты' },
				{
					id: CounterpartyCategory.Subcontractor.toLowerCase(),
					title: 'Субподрядчики',
				},
				{
					id: CounterpartyCategory.Supplier.toLowerCase(),
					title: 'Поставщики',
				},
			]}
		/>
	);
};
