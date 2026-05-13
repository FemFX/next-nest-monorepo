import { Avatar } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';

export function ContactListItem({
	avatar,
	title,
	onClick,
	isActive,
	description,
}: {
	avatar?: string;
	title: string;
	description?: string;
	onClick?: () => void;
	isActive?: boolean;
}) {
	return (
		<div
			onClick={onClick}
			onKeyDown={onClick}
			className={cn(
				'flex h-[72px] flex-none cursor-pointer items-center overflow-hidden whitespace-nowrap rounded-xl bg-[var(--g-color-private-white-1000-solid)] p-[.5625rem] text-black transition hover:bg-[var(--g-color-private-black-50-solid)]',
				{ '!bg-[rgb(51,144,236)]': isActive },
			)}
		>
			<Avatar
				imgUrl={avatar}
				text={title}
				size="l"
				className="!size-[54px] mr-[.5rem] flex-none"
			/>
			<div className="flex-1 overflow-hidden">
				<div className="flex items-center justify-start">
					<div className="flex items-center justify-start gap-1 overflow-hidden text-ellipsis leading-6">
						<h3
							className={cn('m-0 truncate text-base font-semibold', {
								'text-white': isActive,
							})}
						>
							{title}
						</h3>
					</div>
				</div>
				<div className="flex items-center justify-start overflow-hidden text-ellipsis leading-6">
					<p
						className={cn(
							'grow overflow-hidden truncate pr-1 text-[0.9375rem] leading-6',
							{
								'text-[rgb(142,142,146)]': !isActive,
								'text-white': isActive,
							},
						)}
					>
						{description}
					</p>
				</div>
			</div>
		</div>
	);
}
