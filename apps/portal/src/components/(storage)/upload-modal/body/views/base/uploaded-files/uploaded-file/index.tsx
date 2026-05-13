import {
	CircleCheck,
	CirclePause,
	CircleXmark,
	TrashBin,
} from '@gravity-ui/icons';
import { Button, Icon, Progress } from '@gravity-ui/uikit';

import { useUploadManagerUploaderContext } from '@/components/(storage)/upload-modal/contexts/file-uploader-context';
import { useUploadManagerFileContext } from '@/components/(storage)/upload-modal/contexts/files-context';
import type { LocalFile } from '@/components/(storage)/upload-modal/types';

import { FilePreview } from './file-preview';

export function UploadModalUploadedFile({
	localFile,
}: {
	localFile: LocalFile;
}) {
	const { onDelete, previewData, extension, shortTitle, size } =
		useUploadManagerFileContext(localFile.uid, localFile.file);
	const { loadingState } = useUploadManagerUploaderContext();

	return (
		<div>
			<div className="flex items-center justify-between">
				<div className="flex items-center gap-x-3">
					<FilePreview
						previewData={previewData}
						extension={extension}
						url={URL.createObjectURL(localFile.file)}
					/>
					<div>
						<p
							className={
								loadingState !== 'idle' && localFile.uploadStatus === 'error'
									? 'font-semibold text-red-500'
									: loadingState !== 'idle' &&
											localFile.uploadStatus === 'success'
										? 'font-semibold text-green-500'
										: 'text-sm font-medium text-gray-800'
							}
						>
							{shortTitle}
						</p>
						<p className="text-xs text-gray-500">{size}</p>
					</div>
				</div>
				<div className="inline-flex items-center gap-x-2">
					{loadingState !== 'idle' && localFile.uploadStatus === 'error' && (
						<CircleXmark width={16} height={16} color="red" />
					)}
					{loadingState !== 'idle' && localFile.uploadStatus === 'success' && (
						<CircleCheck width={16} height={16} color="green" />
					)}
					{loadingState !== 'idle' &&
						localFile.uploadStatus === 'uploading' && (
							<CirclePause width={16} height={16} />
						)}
					<Button type="button" onClick={onDelete} view="flat" size="s">
						<Icon data={TrashBin} size={16} />
					</Button>
				</div>
			</div>
			{loadingState !== 'idle' && (
				<Progress
					value={localFile.uploadProgress}
					size="s"
					className="mt-2! h-2!"
					theme={
						localFile.uploadStatus === 'error'
							? 'danger'
							: localFile.uploadStatus === 'uploading'
								? 'warning'
								: 'success'
					}
					loading={localFile.uploadStatus === 'uploading'}
					// TODO: Add aria attributes
					// role="progressbar"
					// aria-valuenow={uploadProgress}
					// aria-valuemin={0}
					// aria-valuemax={100}
				/>
			)}
		</div>
	);
}
