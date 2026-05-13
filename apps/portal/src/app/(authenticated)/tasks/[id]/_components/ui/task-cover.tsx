import { getStorageObjectViewUrl } from '@/utils/get-storage-object-view-url';
import Image from 'next/image';

export function TaskCover({
	coverId,
	title,
}: { coverId: string; title: string }) {
	return (
		<div className="relative h-[200px] w-full shadow-[0_4px_60px_#00000040] overflow-hidden">
			<Image
				src={getStorageObjectViewUrl(coverId)}
				width={1920}
				height={1080}
				alt={title}
				className="absolute left-0 top-0 block size-full blur-[10px]"
			/>
			<Image
				src={getStorageObjectViewUrl(coverId)}
				width={1920}
				height={1080}
				alt={title}
				className="relative z-3 mx-auto my-0 block h-full object-contain object-center transition-[0.25s]"
			/>
		</div>
	);
}
