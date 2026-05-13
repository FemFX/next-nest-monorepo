'use client';

import { Text } from '@gravity-ui/uikit';
import { useGetUser } from '@manage-easy/sdk/hooks/users';

import { OverviewTab } from '@/app/(authenticated)/contacts/[id]/_components/overview-tab';

import { OverviewUserInfo } from '@/app/(authenticated)/contacts/[id]/_components/overview-user-info';
import { Card } from '@/components/ui/card';
import { getStorageObjectViewUrl } from '@/utils/get-storage-object-view-url';

export function PersonaInformation({ userId }: { userId: number }) {
	const { data } = useGetUser(userId, {
		query: {
			select: (data) => ({
				contactId: data.contactId,
				avatarUrl: data.avatarId
					? getStorageObjectViewUrl(data.avatarId)
					: undefined,
			}),
		},
	});

	return (
		<Card
			view="raised"
			className="flex flex-col gap-[24px] px-[24px] py-[20px]"
		>
			<Text variant="subheader-2">Персональные данные</Text>
			<OverviewUserInfo userId={userId} isProfile />
			{data?.contactId && <OverviewTab contactId={data.contactId} isUser />}
		</Card>
	);
}
