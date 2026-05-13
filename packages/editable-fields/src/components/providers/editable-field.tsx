import {
	type PropsWithChildren,
	createContext,
	useCallback,
	useMemo,
} from 'react';

import { useDisclosure } from '@mantine/hooks';

import { useEditable } from '../../hooks/use-editable';

export type EditableFieldContextType = {
	isOpen: boolean;
	open: () => void;
	close: () => void;
};

export const EditableFieldContext =
	createContext<EditableFieldContextType | null>(null);

export type EditableFieldProviderProps = PropsWithChildren<{
	onClose?: () => void;
}>;

export function EditableFieldProvider<T>({
	children,
	onClose,
}: EditableFieldProviderProps) {
	const [isOpen, { open, close }] = useDisclosure();
	const { onReset } = useEditable<T>();

	const handleClose = useCallback(() => {
		close();
		onReset?.();
		if (onClose) {
			setTimeout(() => {
				onClose();
			}, 500);
		}
	}, [close, onClose, onReset]);

	const contextValue = useMemo(
		() => ({
			isOpen,
			open,
			close: handleClose,
		}),
		[handleClose, isOpen, open],
	);

	return (
		<EditableFieldContext.Provider value={contextValue}>
			{children}
		</EditableFieldContext.Provider>
	);
}
