import { Button, Modal, Tooltip } from '@gravity-ui/uikit';
import { memo, useRef } from 'react';

import { blobToFile } from '@/utils/files';

import './styles.scss';
import { CircleStencil, CropperRef } from 'react-mobile-cropper';
import 'react-mobile-cropper/dist/style.css';
import dynamic from 'next/dynamic';

const Cropper = dynamic(
	() => import('react-mobile-cropper').then((e) => e.Cropper),
	{
		ssr: false,
	},
);

// const cropperResultOptions: Croppie.ResultOptions & { type: 'blob' } = {
// 	type: 'blob',
// 	quality: 1,
// 	format: 'jpeg',
// 	circle: false,
// 	size: { width: 1024, height: 1024 },
// };

const CropModal = ({
	fileUri,
	onChange,
	onClose,
}: {
	fileUri?: string;
	onChange: (file: File) => void;
	onClose: () => void;
}) => {
	const cropperRef = useRef<CropperRef>(null);

	return (
		<Modal
			open={Boolean(fileUri)}
			onClose={onClose}
			onOutsideClick={onClose}
			keepMounted
			contentClassName="relative"
		>
			{fileUri && (
				<div className="max-w-[1024px]">
					<Cropper
						ref={cropperRef}
						src={fileUri}
						stencilComponent={CircleStencil}
						stencilProps={{ grid: true }}
					/>
				</div>
			)}

			<div className="flex items-center justify-center py-[16px]">
				<Tooltip content="Обрезать изображение">
					<Button
						// className="absolute bottom-[20px] right-[16px] z-10"
						view="action"
						extraProps={{
							'aria-label': 'Обрезать изображение',
						}}
						size="xl"
						onClick={() => {
							const canvas = cropperRef.current?.getCanvas();
							if (canvas) {
								canvas.toBlob((blob) => {
									if (blob) {
										onChange(blobToFile(blob, 'avatar.png'));
									}
								}, 'image/jpeg');
							}
						}}
					>
						Обрезать изображение
						{/*<Icon className="text-white!" data={Check} size={16} />*/}
					</Button>
				</Tooltip>
			</div>
		</Modal>
	);
};

const MemorizedCropModal = memo(CropModal);

export { MemorizedCropModal as CropModal };
