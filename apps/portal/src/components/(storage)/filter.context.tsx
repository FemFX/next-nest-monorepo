import { FileType } from '@/lib/file-type';
import { MediableEntity } from '@manage-easy/sdk/types';
import { ReactNode, createContext, use, useCallback, useState } from 'react';

type Item = {
	id: number;
	title: string;
	description: string;
	isSystem: boolean;
	type: 'folder' | FileType;
	url: string;
	src: string | undefined;
	projectWorkId: number | null | undefined;
	projectStageId: number | null | undefined;
	objectId?: string;
};

type Type = 'all' | 'unallocated' | keyof typeof MediableEntity;

type FilterContextType<T extends Item> = {
	currentFilter: Type;
	setCurrentFilter: (filter: Type) => void;
	selectedId: number | null;
	setSelectedId: (id: number | null) => void;
	applyFilter: (items: T[]) => T[];
};

// biome-ignore lint/suspicious/noExplicitAny: <explanation>
const FilterContext = createContext<FilterContextType<any>>({
	currentFilter: 'all',
	setCurrentFilter: () => {},
	selectedId: null,
	setSelectedId: () => {},
	applyFilter: (items) => items,
});

export const FilterProvider = <T extends Item>({
	children,
}: { children: ReactNode }) => {
	const [currentFilter, setCurrentFilter] = useState<Type>('all');
	const [selectedId, setSelectedId] = useState<number | null>(null);

	const applyFilter = useCallback(
		(items: T[]) => {
			return items.filter((item) => {
				if (currentFilter === 'unallocated') {
					return !item.projectStageId && !item.projectWorkId;
				}
				if (currentFilter === 'work') {
					return selectedId
						? item.projectWorkId === selectedId
						: !!item.projectWorkId;
				}
				if (currentFilter === 'stage') {
					return selectedId
						? item.projectStageId === selectedId
						: !!item.projectStageId;
				}
				return currentFilter === 'all';
			});
		},
		[currentFilter, selectedId],
	);

	const handleSetFilter = useCallback((filter: Type) => {
		setCurrentFilter(filter);
		setSelectedId(null); // Сбрасываем ID при смене типа фильтра
	}, []);

	return (
		<FilterContext.Provider
			value={{
				currentFilter,
				setCurrentFilter: handleSetFilter,
				selectedId,
				setSelectedId,
				applyFilter,
			}}
		>
			{children}
		</FilterContext.Provider>
	);
};

export const useFilterContext = <T extends Item>(): FilterContextType<T> => {
	const context = use(FilterContext);
	if (!context) {
		throw new Error('useFilterContext must be used within a FilterContext');
	}
	return context;
};
