import {
	type PropsWithChildren,
	createContext,
	useCallback,
	useEffect,
	useMemo,
	useState,
} from 'react';

import cloneDeep from 'lodash/cloneDeep';
import pick from 'lodash/pick';
import set from 'lodash/set';

export type EditableContextType<T> = {
	isLoading?: boolean;
	entity: T;
	formState: Partial<T>;
	onUpdate: <K extends keyof T>(path: K | string, value: unknown) => void;
	onSave: (paths: string[]) => Promise<void>;
	onReset: () => void;
};

export const EditableContext =
	createContext<EditableContextType<unknown> | null>(null);

export type EditableProviderProps<T> = PropsWithChildren<{
	isLoading?: boolean;
	entity: T;
	onSave: (values: Partial<T>) => Promise<void>;
}>;

export function EditableProvider<T>({
	entity,
	onSave,
	children,
	isLoading,
}: EditableProviderProps<T>) {
	const [formState, setFormState] = useState<Partial<T>>(cloneDeep(entity));

	useEffect(() => {
		setFormState(cloneDeep(entity));
	}, [entity]);

	const handleUpdate = useCallback((path: string, value: unknown) => {
		setFormState((prev) => {
			const newState = cloneDeep(prev);
			set(newState, path, value);
			return newState;
		});
	}, []);

	const handleSave = useCallback(
		async (paths: string[]) => {
			const filteredFormState = pick(formState, paths);
			await onSave(filteredFormState);
		},
		[onSave, formState],
	);

	const handleReset = useCallback(() => {
		setFormState(cloneDeep(entity));
	}, [entity]);

	const contextValue = useMemo(
		() => ({
			entity,
			formState,
			onUpdate: handleUpdate,
			onSave: handleSave,
			onReset: handleReset,
			isLoading,
		}),
		[entity, formState, handleUpdate, handleSave, handleReset, isLoading],
	);

	return (
		<EditableContext.Provider value={contextValue}>
			{children}
		</EditableContext.Provider>
	);
}
