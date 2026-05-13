import type React from 'react';
import { type PropsWithChildren, useCallback } from 'react';

import { useBodyScrollLock } from '@/hooks/useBodyScrollLock';
import { Portal } from '@gravity-ui/uikit';
import { useDisclosure } from '@mantine/hooks';
import { CSSTransition } from 'react-transition-group';

const classNames = {
	appear: 'g-upload-modal_appear',
	appearActive: 'g-upload-modal_appear_active',
	appearDone: 'g-upload-modal_appear_done',
	enter: 'g-upload-modal_enter',
	enterActive: 'g-upload-modal_enter_active',
	enterDone: 'g-upload-modal_enter_done',
	exit: 'g-upload-modal_exit',
	exitActive: 'g-upload-modal_exit_active',
	exitDone: 'g-upload-modal_exit_done',
};

export function UploadModalWrapper({
	isOpen,
	children,
	containerRef,
}: PropsWithChildren<{
	isOpen: boolean;
	containerRef: React.RefObject<HTMLDivElement>;
}>) {
	const [inTransition, { open: startTransition, close: endTransition }] =
		useDisclosure(false);

	useBodyScrollLock({
		enabled: isOpen || inTransition,
	});

	const addEndListener = useCallback(
		(done: () => void) => {
			containerRef.current?.addEventListener('animationend', done);
		},
		[containerRef],
	);

	return (
		<CSSTransition
			nodeRef={containerRef}
			in={isOpen}
			addEndListener={addEndListener}
			classNames={classNames}
			mountOnEnter
			unmountOnExit
			appear
			onEnter={startTransition}
			onExit={startTransition}
			onEntered={endTransition}
			onExited={endTransition}
		>
			<Portal>{children}</Portal>
		</CSSTransition>
	);
}
