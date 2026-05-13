'use client';

import dynamic from 'next/dynamic';

const AvatarField = dynamic(
	() =>
		import('@/app/(authenticated)/profile/_components/avatar-field').then(
			(e) => e.AvatarField,
		),
	{ ssr: false },
);
import { getStorageObjectViewUrl } from '@/utils/get-storage-object-view-url';
import { useGetUser } from '@manage-easy/sdk/hooks/users';

export function UserAvatar({ userId }: { userId: number }) {
	const { data: avatarUrl, isPending } = useGetUser(userId, {
		query: {
			select: (data) =>
				data.avatarId ? getStorageObjectViewUrl(data.avatarId) : undefined,
		},
	});

	return (
		<AvatarField
			userId={userId}
			avatarUrl={avatarUrl}
			large
			iconOnHover
			loading={isPending}
		/>
	);
}
