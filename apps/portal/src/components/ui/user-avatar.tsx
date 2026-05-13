import { getStorageObjectViewUrl } from '@/utils/get-storage-object-view-url';
import { Avatar, Tooltip } from '@vkontakte/vkui';
import { getInitials } from '../layout/right-panel';

export function UserAvatar({
	name,
	avatarId,
	id,
	size,
	className,
}: {
	id?: number;
	avatarId?: string;
	name: string;
	size?: number;
	className?: string;
}) {
	return (
		<div className="flex items-center">
			<button
				type="button"
				// onClick={() => {
				// 	setIsOpenChatDrawer(true);
				// 	setCurrentPeerId(user.id);
				// }}
				className={className}
			>
				<Tooltip title={name} placement="left" appearance="black">
					{/* {!user.avatarId && ( */}
					<Avatar
						size={size || 30}
						gradientColor={(((id || 1) % 6) + 1) as 1 | 2 | 3 | 4 | 5 | 6}
						src={avatarId ? getStorageObjectViewUrl(avatarId) : undefined}
						initials={getInitials(name)}
					/>
				</Tooltip>
			</button>
		</div>
	);
}
