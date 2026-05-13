import {
	Camera,
	Display,
	FolderOpen,
	Link,
	Smartphone,
} from '@gravity-ui/icons';

import { useUploadManagerDropAreaContext } from '@/components/(storage)/upload-modal/contexts/droparea-context';
import { useUploadManagerViewContext } from '@/components/(storage)/upload-modal/contexts/view-context';

import { useMobile } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import { UploadOptionButton } from './upload-option-button';

export function UploadModalUploadOptions({ small }: { small?: boolean }) {
	return (
		<div
			className={cn({
				'max-md:grid max-md:grid-cols-2 md:flex md:items-center gap-6': !small,
				'flex items-center gap-2 md:gap-6': small,
			})}
		>
			<UploadModalUploadFileManagerOption small={small} />
			<UploadModalUploadStorageOption small={small} />
			<UploadModalUploadUrlOption small={small} />
			<UploadModalUploadCameraOption small={small} />
		</div>
	);
}

export function UploadModalUploadFileManagerOption({
	small,
}: { small?: boolean }) {
	const { openFileManager } = useUploadManagerDropAreaContext();
	const isMobile = useMobile();
	return (
		<UploadOptionButton
			title={isMobile ? 'Телефон' : 'Компьютер'}
			onClick={(event) => {
				event.stopPropagation();
				event.preventDefault();
				openFileManager();
			}}
			small={small}
		>
			{isMobile ? (
				<Smartphone
					width={small ? '16' : '20'}
					height={small ? '16' : '20'}
					color="#383838"
				/>
			) : (
				<Display
					width={small ? '16' : '20'}
					height={small ? '16' : '20'}
					color="#383838"
				/>
			)}
		</UploadOptionButton>
	);
}

function UploadModalUploadCameraOption({ small }: { small?: boolean }) {
	const { openCamera } = useUploadManagerViewContext();
	return (
		<UploadOptionButton title="Камера" onClick={openCamera} small={small}>
			<Camera
				width={small ? '16' : '20'}
				height={small ? '16' : '20'}
				color="#383838"
			/>
		</UploadOptionButton>
	);
}

function UploadModalUploadUrlOption({ small }: { small?: boolean }) {
	const { openLinkManager } = useUploadManagerViewContext();
	return (
		<UploadOptionButton title="Ссылка" onClick={openLinkManager} small={small}>
			<Link
				width={small ? '16' : '20'}
				height={small ? '16' : '20'}
				color="#383838"
			/>
		</UploadOptionButton>
	);
}

function UploadModalUploadStorageOption({ small }: { small?: boolean }) {
	const { openStorageManager } = useUploadManagerViewContext();
	return (
		<UploadOptionButton title="Диск" onClick={openStorageManager} small={small}>
			<FolderOpen
				width={small ? '16' : '20'}
				height={small ? '16' : '20'}
				color="#383838"
			/>
		</UploadOptionButton>
	);
}
