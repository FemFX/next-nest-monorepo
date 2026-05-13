'use client';

import { Tab, TabList } from '@gravity-ui/uikit';
import { create } from 'zustand/react';

type FinancesTab = 'all' | 'imprest-fund';

type State = {
	tab: FinancesTab;
};

type Action = {
	setTab: (tab: State['tab']) => void;
};

const useStore = create<State & Action>((set) => ({
	tab: 'all',
	setTab: (newTab: State['tab']) => set({ tab: newTab }),
}));

export function OperationsTabs() {
	const { tab, setTab } = useStore();
	return (
		<TabList value={tab} onUpdate={(e) => setTab(e as FinancesTab)}>
			<Tab value="all">Все</Tab>
			<Tab value="imprest-fund">Подотчет</Tab>
		</TabList>
	);
}

export function useFinancesTab() {
	return useStore((state) => state.tab);
}
