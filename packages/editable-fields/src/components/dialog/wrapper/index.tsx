import type { PropsWithChildren } from 'react';

import { Dialog, type DialogProps, useMobile } from '@gravity-ui/uikit';

import { useEditableField } from '../../../hooks/use-editable-field';

export function EditableFieldDialogWrapper({
	children,
	size,
	...props
}: PropsWithChildren<
	Omit<
		DialogProps,
		'disableOutsideClick' | 'onClose' | 'onOutsideClick' | 'open' | 'children'
	>
>) {
	const isMobile = useMobile();
	const { isOpen, close } = useEditableField();

	return (
		<Dialog
			{...props}
			disableOutsideClick={isMobile}
			open={isOpen}
			size={isMobile ? 's' : size}
			onClose={close}
			onOutsideClick={close}
		>
			{children}
		</Dialog>
	);
}
