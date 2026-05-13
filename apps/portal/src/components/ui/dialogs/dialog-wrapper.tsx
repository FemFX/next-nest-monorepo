import type { CSSProperties, ReactNode } from 'react';

import { Dialog, useMobile } from '@gravity-ui/uikit';

export function DialogWrapper({
	children,
	onClose,
	isOpen,
	title,
	size = 'l',
}: {
	title: string;
	children: ReactNode;
	onClose: () => void;
	isOpen: boolean;
	size?: 's' | 'm' | 'l';
	style?: CSSProperties;
}) {
	const isMobile = useMobile();

	return (
		<Dialog
			open={isOpen}
			size={isMobile ? undefined : size}
			disableOutsideClick={isMobile}
			onClose={onClose}
			onOutsideClick={onClose}
			hasCloseButton
			modalClassName="create-dialog-modal"
		>
			<Dialog.Header caption={title} />
			<Dialog.Body>{children}</Dialog.Body>
		</Dialog>
	);
}
