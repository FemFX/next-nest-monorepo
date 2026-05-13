import { memo } from 'react';

import { cn } from '@manage-easy/cn';

import './file-preview.scss';

const FilePreview = ({
	extension = '',
	previewData,
	className,
	url,
}: {
	extension?: string;
	previewData?: string;
	className?: string;
	url?: string;
}) => {
	const REM = Number.parseInt(
		getComputedStyle(document.documentElement).fontSize,
		10,
	);

	return (
		<div className={cn('File', className)}>
			<div className="file-icon-container">
				{previewData ? (
					<div className="file-preview media-inner">
						<img
							src={url ? url : previewData}
							className="full-media"
							width={3 * REM}
							height={3 * REM}
							draggable={false}
							alt=""
						/>
					</div>
				) : (
					<div className={`file-icon ${getColorFromExtension(extension)}`}>
						{extension.length <= 4 && (
							<span className="file-ext" dir="auto">
								{extension}
							</span>
						)}
					</div>
				)}
			</div>
		</div>
	);
};

function getColorFromExtension(extension: string) {
	switch (extension) {
		case 'apk':
		case 'xls':
		case 'xlsx':
		case 'ods':
			return 'green';
		case 'zip':
		case 'rar':
		case '7z':
		case 'tar':
		case 'gz':
		case 'bz2':
		case 'liz':
		case 'lz4':
		case 'lz5':
		case 'xz':
		case 'zst':
		case 'wim':
		case 'ppt':
		case 'pptx':
		case 'odp':
			return 'orange';
		case 'pdf':
		case 'xps':
			return 'red';
		default:
			return 'default';
	}
}

const MemorizedFilePreview = memo(FilePreview);

export { MemorizedFilePreview as FilePreview };
