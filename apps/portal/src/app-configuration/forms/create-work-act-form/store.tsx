import type { ProjectWorkEntity } from '@manage-easy/sdk/types';
import { PropsWithChildren, createContext, use, useRef } from 'react';
import { createStore, useStore } from 'zustand/index';
import { immer } from 'zustand/middleware/immer';

type State = {
	remainingWorks: ProjectWorkEntity[];
	selectedWorks: ProjectWorkEntity[];
};

type Actions = {
	deselectAll: () => void;
	deselect: (resource: ProjectWorkEntity) => void;
	selectAll: () => void;
	select: (resource: ProjectWorkEntity) => void;
	updateAmount: (id: number, amount: number) => void;
	updateQuantity: (id: number, quantity: number) => void;
	updateUnitPrice: (id: number, unitPrice: number) => void;
	updateComment: (id: number, comment: string) => void;
};

type Store = State & Actions;

const createCreateWorkActStore = (initState: State) => {
	return createStore<Store>()(
		immer((set) => ({
			...initState,
			deselectAll: () =>
				set((state) => {
					state.remainingWorks.push(...state.selectedWorks);
					state.selectedWorks = [];
				}),
			deselect: (value) =>
				set((state) => {
					state.selectedWorks = state.selectedWorks.filter(
						(e) => e.id !== value.id,
					);
					state.remainingWorks.push(value);
				}),
			selectAll: () =>
				set((state) => {
					state.selectedWorks.push(...state.remainingWorks);
					state.remainingWorks = [];
				}),
			updateAmount: (id: number, amount: number) =>
				set((state) => {
					const resource = state.selectedWorks.find((r) => r.id === id);
					if (resource) {
						resource.actualAmount = amount;
					}
				}),
			updateQuantity: (id: number, quantity: number) =>
				set((state) => {
					const resource = state.selectedWorks.find((r) => r.id === id);
					if (resource) {
						resource.actualVolume = quantity;
						resource.actualAmount =
							resource.actualVolume * resource.actualUnitPrice;
					}
				}),
			updateUnitPrice: (id: number, unitPrice: number) =>
				set((state) => {
					const resource = state.selectedWorks.find((r) => r.id === id);
					if (resource) {
						resource.actualUnitPrice = unitPrice;
						resource.actualAmount =
							resource.actualVolume * resource.actualUnitPrice;
					}
				}),
			updateComment: (id: number, comment: string) =>
				set((state) => {
					const resource = state.selectedWorks.find((r) => r.id === id);
					if (resource) {
						resource.comment = comment;
					}
				}),

			select: (value) =>
				set((state) => {
					state.selectedWorks.push(value);
					state.remainingWorks = state.remainingWorks.filter(
						(e) => e.id !== value.id,
					);
				}),
		})),
	);
};

type CreateWorkActStoreApi = ReturnType<typeof createCreateWorkActStore>;

const CreateWorkActStoreContext = createContext<
	CreateWorkActStoreApi | undefined
>(undefined);

export const CreateWorkActStoreProvider = ({
	children,
	initState,
}: PropsWithChildren<{ initState: State }>) => {
	const storeRef = useRef<CreateWorkActStoreApi>(undefined);
	if (!storeRef.current) {
		storeRef.current = createCreateWorkActStore(initState);
	}

	return (
		<CreateWorkActStoreContext value={storeRef.current}>
			{children}
		</CreateWorkActStoreContext>
	);
};

export const useCreateWorkActStore = <T,>(selector: (store: Store) => T): T => {
	const ctx = use(CreateWorkActStoreContext);

	if (!ctx) {
		throw new Error(
			'useCreateWorkActStore must be used within CreateWorkActStoreProvider',
		);
	}

	return useStore(ctx, selector);
};
