import type { PropsWithChildren } from 'react';

import type { StorageObjectEntity } from '@manage-easy/sdk/types';
import { useDisclosure } from '@mantine/hooks';

import { UploadManagerModal } from '@/components/(storage)/upload-modal';
import { CreateButton } from '@/components/ui/create-button';

export function UploadManagerButton({
	onSuccess,
	isPending = false,
	options,
	multiply = false,
	children,
}: PropsWithChildren<{
	isPending?: boolean;
	// Allow drag 'n' drop (or selection from the file dialog) of multiple files
	multiply?: boolean;
	onSuccess: (objects: StorageObjectEntity[]) => void;
	options?: {
		// Set accepted file types. Checkout https://developer.mozilla.org/en-US/docs/Web/API/window/showOpenFilePicker types option for more information.
		accept?: Record<string, string[]>;
		// Maximum accepted number of files The default value is 0 which means there is no limitation to how many files are accepted.
		maxFiles?: number;
		// Maximum file size (in bytes)
		maxSize?: number;
	};
}>) {
	const [isOpen, { open, close }] = useDisclosure();

	return (
		<>
			<CreateButton loading={isPending} onClick={open}>
				{children ?? `Загрузить ${multiply ? 'файлы' : 'файл'}`}
			</CreateButton>
			<UploadManagerModal
				isOpen={isOpen}
				onClose={close}
				options={{
					...options,
					multiply,
				}}
				onSuccess={onSuccess}
			/>
		</>
	);
}
