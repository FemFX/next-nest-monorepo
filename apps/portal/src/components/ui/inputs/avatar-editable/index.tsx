import type { ChangeEvent } from 'react';
import { memo, useCallback, useEffect, useState } from 'react';

import { Camera } from '@gravity-ui/icons';
import { Icon, Spin } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import './styles.scss';
const CropModal = dynamic(
	() =>
		import('@/components/ui/inputs/avatar-editable/crop-modal').then(
			(e) => e.CropModal,
		),
	{
		ssr: false,
	},
);
import { blobToDataUri } from '@/utils/files';
import dynamic from 'next/dynamic';

function AvatarEditable({
	disabled,
	isForForum,
	currentAvatarBlobUrl,
	onChange,
	loading,
	large,
	iconOnHover,
}: {
	disabled?: boolean;
	isForForum?: boolean;
	currentAvatarBlobUrl?: string;
	onChange: (file: File) => void;
	loading?: boolean;
	large?: boolean;
	iconOnHover?: boolean;
}) {
	const [selectedFileUri, setSelectedFileUri] = useState<string | undefined>();
	const [croppedBlobUrl, setCroppedBlobUrl] = useState<string | undefined>(
		currentAvatarBlobUrl,
	);

	useEffect(() => {
		setCroppedBlobUrl(currentAvatarBlobUrl);
	}, [currentAvatarBlobUrl]);

	async function handleSelectFile(event: ChangeEvent<HTMLInputElement>) {
		const target = event.target as HTMLInputElement;
		if (!target?.files?.[0]) {
			return;
		}
		const dataUri = await blobToDataUri(target.files[0]);
		setSelectedFileUri(dataUri);
		target.value = '';
	}

	const handleAvatarCrop = useCallback(
		(croppedImg: File) => {
			setSelectedFileUri(undefined);
			onChange(croppedImg);

			if (croppedBlobUrl && croppedBlobUrl !== currentAvatarBlobUrl) {
				URL.revokeObjectURL(croppedBlobUrl);
			}
			setCroppedBlobUrl(URL.createObjectURL(croppedImg));
		},
		[croppedBlobUrl, currentAvatarBlobUrl, onChange],
	);

	return (
		<div className={cn('AvatarEditable', iconOnHover && 'iconOnHover')}>
			<label
				className={cn(
					croppedBlobUrl && 'filled',
					disabled && 'disabled',
					isForForum && 'rounded-square',
					large && 'large',
				)}
			>
				<input
					type="file"
					onChange={handleSelectFile}
					accept="image/png, image/jpeg"
				/>
				{loading ? (
					<Spin
						style={{
							'--g-color-line-brand': 'white',
						}}
						className="icon icon-camera-add z-100 size-[48px]!"
					/>
				) : (
					<Icon
						data={Camera}
						size={large ? 96 : 48}
						className="icon icon-camera-add"
					/>
				)}
				{croppedBlobUrl && (
					<img src={croppedBlobUrl} draggable={false} alt="Avatar" />
				)}
			</label>
			<CropModal
				fileUri={selectedFileUri}
				onClose={() => setSelectedFileUri(undefined)}
				onChange={handleAvatarCrop}
			/>
		</div>
	);
}

const MemorizedAvatarEditable = memo(AvatarEditable);

export { MemorizedAvatarEditable as AvatarEditable };
