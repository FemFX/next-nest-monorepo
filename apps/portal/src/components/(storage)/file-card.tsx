'use client';
import { forwardRef, useState } from 'react';

import { FileType } from '@/lib/file-type';
import type { DraggableAttributes } from '@dnd-kit/core';
import type { SyntheticListenerMap } from '@dnd-kit/core/dist/hooks/utilities';
import { EllipsisVertical } from '@gravity-ui/icons';
import {
	Button,
	Checkbox,
	DropdownMenu,
	type DropdownMenuItem,
	Icon,
	Text,
	Tooltip,
	useMobile,
} from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';

export const FileCardAssetIconD: Record<FileType, string> = {
	[FileType.Text]:
		'M37.3337 5.83334V21.8333H53.3337M42.667 35.1667H21.3337M42.667 45.8333H21.3337M26.667 24.5H21.3337M38.667 5.83334H16.0003C14.5858 5.83334 13.2293 6.39525 12.2291 7.39544C11.2289 8.39563 10.667 9.75219 10.667 11.1667V53.8333C10.667 55.2478 11.2289 56.6044 12.2291 57.6046C13.2293 58.6048 14.5858 59.1667 16.0003 59.1667H48.0003C49.4148 59.1667 50.7714 58.6048 51.7716 57.6046C52.7718 56.6044 53.3337 55.2478 53.3337 53.8333V20.5L38.667 5.83334Z',
	[FileType.Spreadsheet]:
		'M37.3332 5.83334V21.8333H53.3332M21.3332 35.1667H26.6665M21.3332 45.8333H26.6665M37.3332 35.1667H42.6665M37.3332 45.8333H42.6665M38.6665 5.83334H15.9998C14.5853 5.83334 13.2288 6.39525 12.2286 7.39544C11.2284 8.39563 10.6665 9.75219 10.6665 11.1667V53.8333C10.6665 55.2478 11.2284 56.6044 12.2286 57.6046C13.2288 58.6048 14.5853 59.1667 15.9998 59.1667H47.9998C49.4143 59.1667 50.7709 58.6048 51.7711 57.6046C52.7713 56.6044 53.3332 55.2478 53.3332 53.8333V20.5L38.6665 5.83334Z',
	[FileType.Archive]:
		'M10.6665 59.1667V11.1667C10.6665 9.83334 11.1998 8.50001 12.2665 7.43334C13.3332 6.36668 14.6665 5.83334 15.9998 5.83334H38.6665L53.3332 20.5V53.8333C53.3332 55.1667 52.7998 56.5 51.7332 57.5667C50.6665 58.6333 49.3332 59.1667 47.9998 59.1667H42.6665M37.3332 5.83334V21.8333H53.3332M26.6665 48.5C23.721 48.5 21.3332 50.8878 21.3332 53.8333C21.3332 56.7789 23.721 59.1667 26.6665 59.1667C29.612 59.1667 31.9998 56.7789 31.9998 53.8333C31.9998 50.8878 29.612 48.5 26.6665 48.5ZM26.6665 48.5V43.1667M26.6665 19.1667V16.5M26.6665 32.5V29.8333',
	[FileType.Audio]:
		'M10.6668 59.1667H48.0002C49.4147 59.1667 50.7712 58.6048 51.7714 57.6046C52.7716 56.6044 53.3335 55.2478 53.3335 53.8333V20.5L38.6668 5.83334H16.0002C14.5857 5.83334 13.2291 6.39525 12.2289 7.39544C11.2287 8.39563 10.6668 9.75219 10.6668 11.1667V16.5M37.3335 5.83334V21.8333H53.3335M5.3335 45.8333V37.8333C5.3335 35.0044 6.4573 32.2913 8.45769 30.2909C10.4581 28.2905 13.1712 27.1667 16.0002 27.1667C18.8291 27.1667 21.5422 28.2905 23.5426 30.2909C25.543 32.2913 26.6668 35.0044 26.6668 37.8333V45.8333M5.3335 45.8333C5.3335 47.3061 6.5274 48.5 8.00016 48.5C9.47292 48.5 10.6668 47.3061 10.6668 45.8333C10.6668 44.3606 9.47292 43.1667 8.00016 43.1667C6.5274 43.1667 5.3335 44.3606 5.3335 45.8333ZM26.6668 45.8333C26.6668 47.3061 25.4729 48.5 24.0002 48.5C22.5274 48.5 21.3335 47.3061 21.3335 45.8333C21.3335 44.3606 22.5274 43.1667 24.0002 43.1667C25.4729 43.1667 26.6668 44.3606 26.6668 45.8333Z',
	[FileType.Video]:
		'M10.6663 21.8333V11.1666C10.6663 9.75216 11.2282 8.3956 12.2284 7.39541C13.2286 6.39522 14.5852 5.83331 15.9997 5.83331H38.6663L53.333 20.5V53.8333C53.333 55.2478 52.7711 56.6044 51.7709 57.6045C50.7707 58.6047 49.4142 59.1666 47.9997 59.1666H10.6663M37.333 5.83331V21.8333H53.333M26.6663 41.8333L37.333 48.5V32.5L26.6663 39.1666M7.99967 32.5H23.9997C25.4724 32.5 26.6663 33.6939 26.6663 35.1666V45.8333C26.6663 47.3061 25.4724 48.5 23.9997 48.5H7.99967C6.52692 48.5 5.33301 47.3061 5.33301 45.8333V35.1666C5.33301 33.6939 6.52692 32.5 7.99967 32.5Z',
	[FileType.Unknown]:
		'M37.3332 5.83331V21.8333H53.3332M38.6665 5.83331H15.9998C14.5853 5.83331 13.2288 6.39522 12.2286 7.39541C11.2284 8.3956 10.6665 9.75216 10.6665 11.1666V53.8333C10.6665 55.2478 11.2284 56.6044 12.2286 57.6045C13.2288 58.6047 14.5853 59.1666 15.9998 59.1666H47.9998C49.4143 59.1666 50.7709 58.6047 51.7711 57.6045C52.7713 56.6044 53.3332 55.2478 53.3332 53.8333V20.5L38.6665 5.83331Z',
	[FileType.Image]:
		'M37.3332 5.83334V21.8333H53.3332M53.3332 45.8333L50.4265 42.9267C49.4272 41.9333 48.0755 41.3758 46.6665 41.3758C45.2575 41.3758 43.9058 41.9333 42.9065 42.9267L26.6665 59.1667M38.6665 5.83334H15.9998C14.5853 5.83334 13.2288 6.39525 12.2286 7.39544C11.2284 8.39563 10.6665 9.75219 10.6665 11.1667V53.8333C10.6665 55.2478 11.2284 56.6044 12.2286 57.6046C13.2288 58.6048 14.5853 59.1667 15.9998 59.1667H47.9998C49.4143 59.1667 50.7709 58.6048 51.7711 57.6046C52.7713 56.6044 53.3332 55.2478 53.3332 53.8333V20.5L38.6665 5.83334ZM31.9998 35.1667C31.9998 38.1122 29.612 40.5 26.6665 40.5C23.721 40.5 21.3332 38.1122 21.3332 35.1667C21.3332 32.2212 23.721 29.8333 26.6665 29.8333C29.612 29.8333 31.9998 32.2212 31.9998 35.1667Z',
};

export const FileCardAssetName: Record<FileType, string> = {
	[FileType.Text]: 'Текстовый документ',
	[FileType.Spreadsheet]: 'Электронная таблица',
	[FileType.Archive]: 'Архив',
	[FileType.Audio]: 'Аудио файл',
	[FileType.Video]: 'Видео файл',
	[FileType.Unknown]: 'Неизвестный тип файла',
	[FileType.Image]: 'Изображение',
};

function getAssetIconSize(size: 'xs' | 's' | 'm') {
	switch (size) {
		case 'xs':
			return 16;
		case 's':
			return 36;
		case 'm':
			return 64;
	}
}

export function AssetIcon({
	size = 'm',
	type,
}: {
	size?: 'xs' | 's' | 'm';
	type: FileType | 'folder';
}) {
	if (type === 'folder') {
		return (
			<svg fill="none" height="71" viewBox="0 0 82 71" width="82">
				<title>Папки</title>
				<path
					d="M30.0608 1.47699H5C2.79086 1.47699 1 3.26785 1 5.47699V65.523C1 67.7321 2.79086 69.523 5 69.523H77C79.2091 69.523 81 67.7321 81 65.523V16.5115C81 14.3023 79.2091 12.5115 77 12.5115H39.0656C37.2302 12.5115 35.6302 11.2623 35.1851 9.48161L33.9414 4.50685C33.4962 2.72618 31.8963 1.47699 30.0608 1.47699Z"
					fill="#638FFF"
					stroke="#4A71D6"
				/>
			</svg>
		);
	}

	const iconSize = getAssetIconSize(size);

	return (
		<svg fill="none" height={iconSize} viewBox="0 0 64 64" width={iconSize}>
			<title>{FileCardAssetName[type]}</title>
			<path
				d={FileCardAssetIconD[type]}
				stroke="black"
				strokeLinecap="round"
				strokeLinejoin="round"
				strokeOpacity="0.7"
				strokeWidth="3.75"
			/>
		</svg>
	);
}

export const FileCard = forwardRef<
	HTMLDivElement,
	{
		title: string;
		description: string;
		size?: 's' | 'm';
		shadow?: boolean;
		type: FileType | 'folder';
		src?: string;
		onClick?: () => void;
		selected?: boolean;
		onSelect?: (_value: boolean) => void;
		onDoubleClick?: () => void;
		onKeyDown?: () => void;
		actions?: (DropdownMenuItem | DropdownMenuItem[])[];
		className?: string;
		tags?: string[];
		attributes?: DraggableAttributes;
		listeners?: SyntheticListenerMap | undefined;
		owner?: UserEntity | null;
		createdAt?: Date | number;
	}
>(
	(
		{
			title,
			description,
			type,
			size = 'm',
			shadow,
			src,
			onClick,
			onDoubleClick,
			onKeyDown,
			onSelect,
			selected,
			actions,
			className,
			owner,
			createdAt,
		},
		ref,
	) => {
		const isMobile = useMobile();
		const isSelectable = typeof onSelect !== 'undefined';
		const isClickable =
			typeof onClick !== 'undefined' || typeof onDoubleClick !== 'undefined';
		return (
			<div
				className={cn(
					'group relative size-full rounded-[0.75rem] border ',
					{
						'cursor-pointer transition-shadow hover:shadow-lg': isClickable,
						'border-blue-500 bg-blue-100': selected,
						'border-[#f0f4f9] bg-[#f0f4f9]': !selected,
					},
					className,
				)}
				onClick={onClick}
				onDoubleClick={onDoubleClick}
				onKeyDown={onKeyDown}
			>
				<div className="flex h-[48px] w-full items-center gap-[12px] px-[12px]">
					<Tooltip content={title} openDelay={200}>
						<Text
							variant="body-1"
							className="text-[#1f1f1f]! font-semibold! text-[14px]! leading-[20px]! w-full select-none overflow-hidden text-ellipsis whitespace-pre"
						>
							{truncateMiddle(title, 24)}
						</Text>
					</Tooltip>
					{actions && (
						<DropdownMenu
							onSwitcherClick={(e) => {
								e.stopPropagation();
								e.preventDefault();
							}}
							items={actions}
							size="m"
							renderSwitcher={(props) => (
								<div className="flex-none">
									<Button
										{...props}
										onDoubleClick={(e) => {
											e.stopPropagation();
											e.preventDefault();
										}}
										view="flat"
										size="m"
									>
										<Icon data={EllipsisVertical} size={16} />
									</Button>
								</div>
							)}
						/>
					)}
				</div>
				<div
					className={cn('relative mx-[.5rem] rounded-[0.75rem]', {
						'mb-[.5rem]': !createdAt && !owner,
					})}
				>
					<div className="bg-white">
						{isSelectable ? (
							<Checkbox
								checked={selected}
								className="absolute left-[8px] top-[8px]"
								size="l"
								onUpdate={(value) => onSelect(value)}
							/>
						) : null}
						<a
							className="flex h-full items-center justify-center"
							data-fancybox={type !== 'folder' && src ? 'gallery' : undefined}
							href={src}
						>
							<div
								ref={ref}
								className={cn(
									'flex items-center justify-center overflow-hidden',
									size === 's' ? 'h-[120px]' : 'h-[180px]',
								)}
							>
								<MemorizedFilePreview
									previewData={src}
									extension={
										title.includes('.') ? title.split('.').pop() : undefined
									}
									isFolder={type === 'folder'}
									url={src}
									small={size === 's'}
								/>
							</div>
						</a>
					</div>
				</div>
				{(createdAt || owner) && (
					<div className="flex h-[48px] w-full items-center gap-[12px] px-[12px]">
						{owner && (
							<div className="flex items-center">
								<div className="flex items-center p-[3px]">
									<UserAvatar
										size={28}
										className="size-[30px] overflow-hidden rounded-full"
										avatarId={owner.avatarId ?? undefined}
										name={owner.displayName}
										id={owner.id}
									/>
								</div>
								{!isMobile && (
									<Text className="ml-[8px]" variant="body-1">
										{owner.displayName}
									</Text>
								)}
							</div>
						)}
						{createdAt && (
							<Text className="text-black/70">
								{formatDateDefault(createdAt)}
							</Text>
						)}
					</div>
				)}
			</div>
		);
	},
);

export function truncateMiddle(text: string, maxLength: number): string {
	if (text.length <= maxLength) return text;

	const halfLength = Math.floor((maxLength - 3) / 2);
	const start = text.slice(0, halfLength);
	const end = text.slice(-halfLength);

	return `${start}...${end}`;
}

import { memo } from 'react';

import './file-preview.scss';
import { UserEntity } from '@manage-easy/sdk/types';
import { formatDateDefault } from '@manage-easy/utils';
import { UserAvatar } from '../ui/user-avatar';

const FilePreview = ({
	isFolder,
	extension = '',
	previewData,
	className,
	url,
	small,
}: {
	isFolder?: boolean;
	extension?: string;
	previewData?: string;
	className?: string;
	url?: string;
	small?: boolean;
}) => {
	const [previewDataState, setPreviewDataState] = useState(previewData);
	return (
		<div className={cn('File h-full justify-center', className)}>
			<div className="file-icon-container flex h-full items-center justify-center overflow-hidden">
				{isFolder ? (
					// <svg viewBox="0 0 48 48" height="124px" width="124px">
					// 	<path
					// 		fill="#FFA000"
					// 		d="M40,12H22l-4-4H8c-2.2,0-4,1.8-4,4v8h40v-4C44,13.8,42.2,12,40,12z"
					// 	/>
					// 	<path
					// 		fill="#FFCA28"
					// 		d="M40,12H8c-2.2,0-4,1.8-4,4v20c0,2.2,1.8,4,4,4h32c2.2,0,4-1.8,4-4V16C44,13.8,42.2,12,40,12z"
					// 	/>
					// </svg>
					<svg
						viewBox="0 0 48 48"
						height={small ? '70px' : '124px'}
						width={small ? '70px' : '124px'}
					>
						<path
							fill="#0277BD"
							d="M42,37.75H6c-1.105,0-2-0.895-2-2V11c0-1.105,0.895-2,2-2h9.172c0.53,0,1.039,0.211,1.414,0.586 l2.121,2.121C18.895,11.895,19.149,12,19.414,12H42c1.105,0,2,0.895,2,2v21.75C44,36.855,43.105,37.75,42,37.75z"
						/>
						<path
							fill="#4FC3F7"
							d="M42,39.75H6c-1.105,0-2-0.895-2-2V16c0-1.105,0.895-2,2-2h36c1.105,0,2,0.895,2,2v21.75 C44,38.855,43.105,39.75,42,39.75z"
						/>
					</svg>
				) : (
					<>
						{previewDataState ? (
							<div
								className={cn(
									'file-preview media-inner size-full! overflow-hidden',
									// small ? 'size-[80px]!' : 'size-[150px]!',
								)}
							>
								<img
									src={url ? url : previewDataState}
									onError={() => setPreviewDataState(undefined)}
									className={cn(
										'full-media size-full! object-contain!',
										// small ? 'size-[80px]' : 'size-[150px]',
									)}
									width={small ? '80px' : '150px'}
									height={small ? '80px' : '150px'}
									draggable={false}
									alt=""
								/>
							</div>
						) : (
							<div
								className={`file-icon flex items-center size-[84px]! pt-[80px]! px-[32px]! pb-[16px]! my-auto ${getColorFromExtension(extension)}`}
							>
								{extension.length <= 4 && (
									<span
										className="file-ext text-[20px]! font-medium!"
										dir="auto"
									>
										{extension}
									</span>
								)}
							</div>
						)}
					</>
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

export const MemorizedFilePreview = memo(FilePreview);
