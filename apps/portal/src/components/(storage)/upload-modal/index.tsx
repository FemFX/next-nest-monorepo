import { type RefObject, useRef } from 'react';

import type { StorageObjectEntity } from '@manage-easy/sdk/types';

import { UploadModalBody } from './body';
import { UploadManagerDropAreaProvider } from './contexts/droparea-context';
import { UploadManagerUploaderProvider } from './contexts/file-uploader-context';
import { UploadManagerFilesProvider } from './contexts/files-context';
import { UploadManagerViewProvider } from './contexts/view-context';
import { UploadModalDropArea } from './drop-area';
import { UploadModalFooter } from './footer';
import { UploadModalForm } from './form';
import { UploadModalHeader } from './header';
import { UploadModalInner } from './inner';
import './styles.scss';
import { UploadModalWrapper } from './wrapper';

export function UploadManagerModal({
	isOpen,
	onClose,
	onSuccess,
	options: baseOptions,
}: {
	isOpen: boolean;
	onClose: () => void;
	onSuccess: (objects: StorageObjectEntity[]) => void;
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
}) {
	const options = {
		accept: baseOptions?.accept,
		multiply: baseOptions?.multiply ?? false,
		maxFiles: baseOptions?.maxFiles,
		maxSize: baseOptions?.maxSize,
	};

	const containerRef = useRef<HTMLDivElement>(null);

	return (
		<UploadModalWrapper
			isOpen={isOpen}
			containerRef={containerRef as RefObject<HTMLDivElement>}
		>
			<UploadManagerViewProvider isOpen={isOpen}>
				<UploadManagerFilesProvider>
					<UploadManagerUploaderProvider>
						<UploadManagerDropAreaProvider options={options}>
							<UploadModalDropArea />
							<UploadModalInner
								containerRef={containerRef as RefObject<HTMLDivElement>}
								isOpen={isOpen}
								onClose={onClose}
							>
								<UploadModalForm onSuccess={onSuccess} onClose={onClose}>
									<UploadModalHeader onClose={onClose} />
									<UploadModalBody multiple={options.multiply} />
									<UploadModalFooter />
								</UploadModalForm>
							</UploadModalInner>
						</UploadManagerDropAreaProvider>
					</UploadManagerUploaderProvider>
				</UploadManagerFilesProvider>
			</UploadManagerViewProvider>
		</UploadModalWrapper>
	);
}
