import { CreateCashFlowDto } from '@manage-easy/sdk/types';
import { createStore } from 'zustand';
import { immer } from 'zustand/middleware/immer';

type CashFlow = Omit<CreateCashFlowDto, 'transactionId'>;

type State = {
	cashFlows: CashFlow[];
};

type Actions = {
	addCashFlow: () => void;
	removeCashFlow: (id: number) => void;
	updateCashFlowAmount: (id: number, amount: number) => void;
	updateCashFlowCategory: (id: number, articleId: number) => void;
	clearCashFlows: () => void;
	setCashFlows: (cashFlows: CashFlow[]) => void;
};

type Store = State & Actions;

const createCashFlowStore = (initState: State) => {
	return createStore<Store>()(
		immer((set) => ({
			...initState,
			addCashFlow: () =>
				set((state) => {
					// biome-ignore lint/suspicious/noExplicitAny: <explanation>
					state.cashFlows.push({ amount: 0 } as any);
				}),
			removeCashFlow: (index: number) =>
				set((state) => {
					state.cashFlows.splice(index, 1);
				}),
			updateCashFlowAmount: (index: number, amount: number) =>
				set((state) => {
					if (state.cashFlows[index]) {
						state.cashFlows[index].amount = amount;
					}
				}),
			updateCashFlowCategory: (index: number, articleId: number) =>
				set((state) => {
					if (state.cashFlows[index]) {
						state.cashFlows[index].articleId = articleId;
					}
				}),
			clearCashFlows: () =>
				set((state) => {
					state.cashFlows = [];
				}),
			setCashFlows: (cashFlows: CashFlow[]) =>
				set((state) => {
					state.cashFlows = cashFlows;
				}),
		})),
	);
};
