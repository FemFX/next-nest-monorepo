'use client';
import { type ReactNode, createContext, use, useMemo } from 'react';

import { useDisclosure } from '@mantine/hooks';
import {
	type DropzoneInputProps,
	type DropzoneRootProps,
	useDropzone,
} from 'react-dropzone';

import { useUploadManagerFilesContext } from '@/components/(storage)/upload-modal/contexts/files-context';
import { errorToast } from '@/lib/toaster';

interface UploadManagerDropAreaContextType {
	dropAreaVisible: boolean;
	onDropAreaOpen: () => void;
	getRootProps: <T extends DropzoneRootProps>(props?: T) => T;
	getInputProps: <T extends DropzoneInputProps>(props?: T) => T;
	openFileManager: () => void;
}

const UploadManagerDropAreaContext = createContext<
	UploadManagerDropAreaContextType | undefined
>(undefined);

export const UploadManagerDropAreaProvider = ({
	children,
	options,
}: {
	children: ReactNode;
	options: {
		accept?: Record<string, string[]>;
		multiply?: boolean;
		maxFiles?: number;
		maxSize?: number;
	};
}) => {
	const { onFilesUpload } = useUploadManagerFilesContext();
	const [dropAreaVisible, { open: onDropAreaOpen, close: onDropAreaClose }] =
		useDisclosure(false);

	const {
		getRootProps,
		getInputProps,
		open: openFileManager,
	} = useDropzone({
		...options,
		maxFiles: options.multiply ? undefined : 1,
		onDrop: (acceptedFiles, fileRejections) => {
			if (fileRejections.length > 0) {
				errorToast(
					'DropArea-reject',
					'Один или несколько файлов не могут быть загружены',
				);
			} else {
				onFilesUpload(acceptedFiles);
			}
			onDropAreaClose();
		},
		onDragLeave: () => {
			onDropAreaClose();
		},
		noClick: true,
	});

	const contextValue = useMemo(
		() => ({
			dropAreaVisible,
			onDropAreaOpen,
			getRootProps,
			getInputProps,
			openFileManager,
		}),
		[
			dropAreaVisible,
			onDropAreaOpen,
			getRootProps,
			getInputProps,
			openFileManager,
		],
	);

	return (
		<UploadManagerDropAreaContext value={contextValue}>
			{children}
		</UploadManagerDropAreaContext>
	);
};

export const useUploadManagerDropAreaContext =
	(): UploadManagerDropAreaContextType => {
		const context = use(UploadManagerDropAreaContext);
		if (!context) {
			throw new Error(
				'useUploadManagerDropAreaContext must be used within a UploadManagerDropAreaContext',
			);
		}
		return context;
	};
