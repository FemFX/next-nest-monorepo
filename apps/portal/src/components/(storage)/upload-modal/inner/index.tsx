import type React from 'react';
import {
	type PropsWithChildren,
	type RefObject,
	useCallback,
	useRef,
} from 'react';

import { useLayer } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';

import { useUploadManagerDropAreaContext } from '@/components/(storage)/upload-modal/contexts/droparea-context';

export function UploadModalInner({
	children,
	containerRef,
	isOpen,
	onClose,
}: PropsWithChildren<{
	isOpen: boolean;
	containerRef: React.RefObject<HTMLDivElement>;
	onClose: () => void;
}>) {
	const contentRef = useRef<HTMLDivElement>(null);
	const { onDropAreaOpen, getInputProps } = useUploadManagerDropAreaContext();

	useLayer({
		open: isOpen,
		onOutsideClick: onClose,
		onClose,
		contentRefs: [contentRef as RefObject<HTMLDivElement>],
		type: 'modal',
	});

	const onDragEnter = useCallback(
		(e: React.DragEvent<HTMLDivElement>) => {
			e.preventDefault();
			e.stopPropagation();
			onDropAreaOpen();
		},
		[onDropAreaOpen],
	);

	return (
		<div
			ref={containerRef}
			className={cn(
				'g-upload-modal g-upload-dialog__modal create-dialog-modal',
				{
					'g-upload-modal_open': isOpen,
				},
			)}
			onDragEnter={onDragEnter}
		>
			<div className="g-upload-modal__content-aligner">
				<div className="g-upload-modal__content-wrapper max-md:w-[90vw] max-md:overflow-x-hidden">
					<div
						ref={contentRef}
						tabIndex={-1}
						aria-modal={isOpen}
						aria-labelledby="upload-dialog-manager-title"
						className="g-upload-modal__content g-upload-modal_has-scroll"
					>
						{children}
						<input {...getInputProps()} />
					</div>
				</div>
			</div>
		</div>
	);
}
