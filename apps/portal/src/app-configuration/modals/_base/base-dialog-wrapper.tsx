import { DialogWrapper } from '@/components/ui/dialogs/dialog-wrapper';
import { useModal } from '@ebay/nice-modal-react';
import { Fancybox } from '@fancyapps/ui';
import { useHotkeys } from '@mantine/hooks';
import { CSSProperties, PropsWithChildren } from 'react';

export function BaseDialogWrapper({
	children,
	title,
	size,
	style,
}: PropsWithChildren<{
	title: string;
	size?: 's' | 'm' | 'l';
	style?: CSSProperties;
}>) {
	const modal = useModal();

	useHotkeys([
		[
			'Escape',
			async () => {
				if (!Fancybox.getInstance()) {
					await modal.hide();
				}
			},
		],
	]);

	return (
		<DialogWrapper
			isOpen={modal.visible}
			title={title}
			onClose={async () => {
				if (!Fancybox.getInstance()) {
					await modal.hide();
				}
			}}
			size={size}
			style={style}
		>
			{children}
		</DialogWrapper>
	);
}
