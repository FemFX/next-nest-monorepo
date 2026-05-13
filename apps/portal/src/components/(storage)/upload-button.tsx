import type { PropsWithChildren } from 'react';

import { Paperclip } from '@gravity-ui/icons';
import { Button, ButtonButtonProps, Icon } from '@gravity-ui/uikit';
import type { StorageObjectEntity } from '@manage-easy/sdk/types';
import { useDisclosure } from '@mantine/hooks';

import { UploadManagerModal } from '@/components/(storage)/upload-modal';

export function UploadButton({
	onSuccess,
	children,
	options,
	showIcon = true,
	...props
}: PropsWithChildren<
	{
		onSuccess: (objects: StorageObjectEntity[]) => void;
		showIcon?: boolean;
		options?: {
			// Set accepted file types. Checkout https://developer.mozilla.org/en-US/docs/Web/API/window/showOpenFilePicker types option for more information.
			accept?: Record<string, string[]>;
			// Allow drag 'n' drop (or selection from the file dialog) of multiple files
			multiply?: boolean;
			// Maximum accepted number of files The default value is 0 which means there is no limitation to how many files are accepted.
			maxFiles?: number;
			// Maximum file size (in bytes)
			maxSize?: number;
		};
	} & Omit<ButtonButtonProps, 'children' | 'onClick'>
>) {
	const [isOpen, { open, close }] = useDisclosure();

	return (
		<>
			<Button view="action" size="l" {...props} onClick={open}>
				{showIcon && <Icon data={Paperclip} />}
				{children}
			</Button>
			<UploadManagerModal
				isOpen={isOpen}
				onClose={close}
				onSuccess={onSuccess}
				options={options}
			/>
		</>
	);
}
