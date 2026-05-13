import { cn } from '@manage-easy/cn';
import type React from 'react';
import type { ReactNode } from 'react';

export function UploadOptionButton({
	title,
	children,
	onClick,
	small,
}: {
	title: string;
	children: ReactNode;
	onClick?: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
	small?: boolean;
}) {
	return (
		<button
			type="button"
			onClick={onClick}
			className="flex flex-col items-center px-2 py-1"
		>
			<div
				className={cn(
					'flex items-center justify-center rounded-full bg-[#f3f3f3]',
					{
						'size-[24px] md:size-[36px]': small,
						'size-[36px]': !small,
					},
				)}
			>
				{children}
			</div>
			<div className="mt-1">{title}</div>
		</button>
	);
}
