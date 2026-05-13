'use client';

import { Button, ButtonButtonProps } from '@gravity-ui/uikit';
import { useRouter } from 'next/navigation';

export function BackButton(props: Omit<ButtonButtonProps, 'onClick'>) {
	const router = useRouter();

	return <Button {...props} onClick={() => router.back()} />;
}
