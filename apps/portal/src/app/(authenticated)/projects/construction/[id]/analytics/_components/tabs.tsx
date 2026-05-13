'use client';

import { Tabs } from '@gravity-ui/uikit/legacy';
import { useQueryState } from 'nuqs';
import { parseAsStringEnum } from 'nuqs/server';

export function ProjectEstimateViews() {
	const [tab, setTab] = useQueryState(
		'view',
		parseAsStringEnum(['all', 'up', 'down']).withDefault('all'),
	);

	return (
		<Tabs
			className="flex-nowrap! overflow-x-auto! whitespace-nowrap! scrollbar-hide"
			activeTab={tab}
			onSelectTab={(e) => setTab(e as 'all' | 'up' | 'down')}
			items={[
				{ title: 'Все', id: 'all' },
				{ title: 'Сниженные значения', id: 'down' },
				{ title: 'Повышенные значения', id: 'up' },
			]}
		/>
	);
}
