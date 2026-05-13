'use client';

import { Modal } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import { useRouter } from 'next/navigation';
import { PropsWithChildren } from 'react';

export function ModalWrapper({
	children,
	className,
}: PropsWithChildren<{ className?: string }>) {
	const router = useRouter();

	return (
		<Modal
			open
			onClose={() => router.back()}
			contentOverflow="auto"
			contentClassName={cn(
				'md:w-[calc(100vw-400px)] rounded-[16px]!',
				className,
			)}
			className="create-dialog-modal"
		>
			{children}
		</Modal>
	);
}
