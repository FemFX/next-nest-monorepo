import { EllipsisVertical, Magnifier, Pin } from '@gravity-ui/icons';
import { Avatar, Button, Icon } from '@gravity-ui/uikit';

export function MainHeader({
	title,
	description,
	avatar,
}: {
	title: string;
	description: string;
	avatar?: string;
}) {
	return (
		<div className="relative z-[11] flex h-14 w-full shrink-0 items-center bg-white py-1 pl-[1.4375rem] pr-[.8125rem] shadow-[0_2px_2px_rgba(114,114,114,0.169)]">
			<div className="flex w-full items-center overflow-hidden whitespace-nowrap text-black">
				<Avatar
					imgUrl={avatar}
					text={title}
					size="l"
					className="mr-[.625rem] !size-10 flex-none"
				/>
				<div className="flex-1 overflow-hidden">
					<div className="flex items-center justify-start">
						<div className="flex items-center justify-start gap-1 overflow-hidden text-ellipsis leading-[1.375rem]">
							<h3 className="m-0 truncate text-[1.0625rem] font-semibold">
								{title}
							</h3>
						</div>
					</div>
					<div className="flex items-center justify-start overflow-hidden text-ellipsis leading-6">
						<p className="grow overflow-hidden truncate text-[.875rem] leading-[1.125rem] text-[rgb(112,117,121)]">
							{description}
						</p>
					</div>
				</div>
			</div>

			<div className="ml-auto flex shrink-0 items-center justify-end">
				<div className="ml-auto flex shrink-0 items-center justify-end gap-2">
					<Button
						view="flat"
						size="l"
						type="button"
						aria-label="Закреплённые сообщения"
						title="Закреплённые сообщения"
					>
						<Icon data={Pin} size={20} className="!text-[rgb(112,117,121)]" />
					</Button>
					<Button
						view="flat"
						size="l"
						type="button"
						aria-label="Искать в чате"
						title="Искать в чате"
					>
						<Icon
							data={Magnifier}
							size={20}
							className="!text-[rgb(112,117,121)]"
						/>
					</Button>
					<Button
						view="flat"
						size="l"
						aria-label="Больше действий"
						title="Больше действий"
					>
						<Icon
							data={EllipsisVertical}
							size={20}
							className="!text-[rgb(112,117,121)]"
						/>
					</Button>
				</div>
			</div>
		</div>
	);
}
