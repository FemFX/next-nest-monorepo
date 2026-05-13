import type { ProjectResourceEntity } from '@manage-easy/sdk/types';
import { PropsWithChildren, createContext, use, useRef } from 'react';
import { createStore, useStore } from 'zustand/index';
import { immer } from 'zustand/middleware/immer';

type State = {
	remainingResources: ProjectResourceEntity[];
	selectedResources: ProjectResourceEntity[];
};

type Actions = {
	deselectAll: () => void;
	deselect: (resource: ProjectResourceEntity) => void;
	selectAll: () => void;
	select: (resource: ProjectResourceEntity) => void;
	updateQuantity: (id: number, quantity: number) => void;
	updateUnitPrice: (id: number, unitPrice: number) => void;
	updateComment: (id: number, comment: string) => void;
};

type Store = State & Actions;

const createCreateSupplyOrderStore = (initState: State) => {
	return createStore<Store>()(
		immer((set) => ({
			...initState,
			deselectAll: () =>
				set((state) => {
					state.remainingResources.push(...state.selectedResources);
					state.selectedResources = [];
				}),
			deselect: (value) =>
				set((state) => {
					state.selectedResources = state.selectedResources.filter(
						(e) => e.id !== value.id,
					);
					state.remainingResources.push(value);
				}),
			selectAll: () =>
				set((state) => {
					state.selectedResources.push(...state.remainingResources);
					state.remainingResources = [];
				}),
			updateQuantity: (id: number, quantity: number) =>
				set((state) => {
					const resource = state.selectedResources.find((r) => r.id === id);
					if (resource) {
						resource.actualVolume = quantity;
						resource.actualAmount =
							resource.actualVolume * resource.actualUnitPrice;
					}
				}),
			updateUnitPrice: (id: number, unitPrice: number) =>
				set((state) => {
					const resource = state.selectedResources.find((r) => r.id === id);
					if (resource) {
						resource.actualUnitPrice = unitPrice;
						resource.actualAmount =
							resource.actualVolume * resource.actualUnitPrice;
					}
				}),
			updateComment: (id: number, comment: string) =>
				set((state) => {
					const resource = state.selectedResources.find((r) => r.id === id);
					if (resource) {
						resource.comment = comment;
					}
				}),

			select: (value) =>
				set((state) => {
					state.selectedResources.push(value);
					state.remainingResources = state.remainingResources.filter(
						(e) => e.id !== value.id,
					);
				}),
		})),
	);
};

type CreateSupplyOrderStoreApi = ReturnType<
	typeof createCreateSupplyOrderStore
>;

const CreateSupplyOrderStoreContext = createContext<
	CreateSupplyOrderStoreApi | undefined
>(undefined);

export const CreateSupplyOrderStoreProvider = ({
	children,
	initState,
}: PropsWithChildren<{ initState: State }>) => {
	const storeRef = useRef<CreateSupplyOrderStoreApi>(undefined);
	if (!storeRef.current) {
		storeRef.current = createCreateSupplyOrderStore(initState);
	}

	return (
		<CreateSupplyOrderStoreContext value={storeRef.current}>
			{children}
		</CreateSupplyOrderStoreContext>
	);
};

export const useCreateSupplyOrderStore = <T,>(
	selector: (store: Store) => T,
): T => {
	const ctx = use(CreateSupplyOrderStoreContext);

	if (!ctx) {
		throw new Error(
			'useCreateSupplyOrderStore must be used within CreateSupplyOrderStoreProvider',
		);
	}

	return useStore(ctx, selector);
};
