'use client';

import { BarsAscendingAlignLeftArrowUp, Magnifier } from '@gravity-ui/icons';
import { Button, Icon, TextInput } from '@gravity-ui/uikit';
import { Tabs } from '@gravity-ui/uikit/legacy';
import Link from 'next/link';
import { useQueryState } from 'nuqs';

export function NavBarTabs({
	active,
	items,
}: {
	active: string;
	items: { pathname: string; title: string }[];
}) {
	return (
		<Tabs
			className="flex-nowrap! overflow-x-auto! whitespace-nowrap! scrollbar-hide"
			activeTab={active}
			items={items.map((e) => ({
				id: e.pathname,
				title: (
					<Link href={e.pathname} prefetch>
						{e.title}
					</Link>
				),
			}))}
		/>
	);
}

export function NavBarSearch() {
	const [query, setQuery] = useQueryState('query', {
		throttleMs: 300,
		clearOnDefault: true,
		defaultValue: '',
	});

	return (
		<TextInput
			hasClear
			className="min-w-[200px]"
			placeholder="Поиск"
			size="l"
			value={query ?? undefined}
			startContent={
				<Button size="l" view="flat-secondary">
					<Icon data={Magnifier} size={16} />
				</Button>
			}
			onUpdate={setQuery}
		/>
	);
}

export function NavBarSort() {
	return (
		<Button size="l" view="outlined">
			<Icon data={BarsAscendingAlignLeftArrowUp} size={16} />
		</Button>
	);
}
