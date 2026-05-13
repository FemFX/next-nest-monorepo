'use client';

import { useGetUser } from '@manage-easy/sdk/hooks/users';

export function UserName({ userId }: { userId: number }) {
	const { data: displayName } = useGetUser(userId, {
		query: {
			select: (data) => data.displayName,
		},
	});

	return displayName ?? 'Загрузка...';
}
