import { Card } from '@/components/ui/card';
import { Text } from '@gravity-ui/uikit';
import { UserAvatar } from './user-avatar';
import { UserName } from './user-name';

export const UserAvatarField = ({ userId }: { userId: number }) => {
	return (
		<Card
			view="raised"
			className="flex h-[400px] flex-col items-center justify-center gap-[24px] px-[24px] py-[20px]"
		>
			<UserAvatar userId={userId} />
			<Text variant="header-2">
				<UserName userId={userId} />
			</Text>
		</Card>
	);
};
