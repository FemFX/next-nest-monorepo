'use client';
import { PropsWithChildren, createContext, use, useRef } from 'react';
import { createStore, useStore } from 'zustand';
import { immer } from 'zustand/middleware/immer';

interface Line {
	id?: number;
	value: string;
	order: number;
}

type State = {
	lines: Line[];
	addedLines: Set<Line>;
	updatedLines: Set<Line>;
	deletedLines: Set<number>;
};
type Actions = {
	setLines: (lines: Line[]) => void;
	addLine: (line: Line, index: number) => void;
	updateLine: (index: number, value: string) => void;
	deleteLine: (index: number) => void;
	pasteLines: (lines: Line[], index: number) => void;
	resetChanges: () => void;
};
type Store = State & Actions;

export const CreateEditTermsStore = (initialState: Pick<State, 'lines'>) => {
	createStore<Store>()(
		immer((set) => ({
			...initialState,
			addedLines: new Set(),
			updatedLines: new Set(),
			deletedLines: new Set(),
			setLines: (lines) => set({ lines }),
			addLine: (line, index) =>
				set((state) => {
					const newLines = [...state.lines];
					newLines.splice(index + 1, 0, line);
					state.addedLines.add(line);
					return { lines: newLines };
				}),
			updateLine: (index, value) =>
				set((state) => {
					const newLines = [...state.lines];
					const line = newLines[index];
					line.value = value;
					if (line.id) {
						state.updatedLines.add(line);
					} else {
						state.addedLines.add(line);
					}
					return { lines: newLines };
				}),
			deleteLine: (index) =>
				set((state) => {
					const newLines = [...state.lines];
					const [deletedLine] = newLines.splice(index, 1);
					if (deletedLine.id) {
						state.deletedLines.add(deletedLine.id);
					} else {
						state.addedLines.delete(deletedLine);
					}
					return { lines: newLines };
				}),
			pasteLines: (linesToPaste, index) =>
				set((state) => {
					const newLines = [...state.lines];
					newLines.splice(index, 1, ...linesToPaste);
					// biome-ignore lint/complexity/noForEach: <explanation>
					linesToPaste.forEach((line) => state.addedLines.add(line));
					return { lines: newLines };
				}),
			resetChanges: () =>
				set((state) => {
					state.addedLines.clear();
					state.updatedLines.clear();
					state.deletedLines.clear();
					return state;
				}),
		})),
	);
};
type CreateTermStoreApi = ReturnType<typeof CreateEditTermsStore>;

const TermStoreContext = createContext<CreateTermStoreApi | undefined>(
	undefined,
);

export const CreateTermStoreProvider = ({
	children,
	initState,
}: PropsWithChildren<{ initState: Pick<State, 'lines'> }>) => {
	const storeRef = useRef<CreateTermStoreApi | undefined>(undefined);
	if (!storeRef.current) {
		storeRef.current = CreateEditTermsStore(initState);
	}

	return (
		<TermStoreContext value={storeRef.current}>{children}</TermStoreContext>
	);
};

export const useCreateTermStore = <T,>(selector: (store: Store) => T): T => {
	const ctx = use(TermStoreContext);

	if (!ctx) {
		throw new Error(
			'useCreateTermStore must be used within CreateTermStoreProvider',
		);
	}

	return useStore(ctx, selector);
};
