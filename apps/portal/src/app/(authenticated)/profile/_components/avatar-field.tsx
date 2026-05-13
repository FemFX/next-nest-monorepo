'use client';

import client from '@manage-easy/sdk/client';
import { useUpdateUser } from '@manage-easy/sdk/hooks/users';
import type { StorageObjectEntity } from '@manage-easy/sdk/types';

import { generateLocalFileUid } from '@/components/(storage)/upload-modal/utils';

import { AvatarEditable } from '@/components/ui/inputs/avatar-editable';
import { env } from '@/lib/env';
import { Spin } from '@gravity-ui/uikit';

export function AvatarField({
	userId,
	avatarUrl,
	large,
	iconOnHover,
	loading,
}: {
	userId: number;
	avatarUrl?: string;
	large?: boolean;
	iconOnHover?: boolean;
	loading?: boolean;
}) {
	const { mutateAsync: updateAvatar, isPending } = useUpdateUser();

	async function onChange(file: File) {
		const formData = new FormData();
		formData.append('file', file);
		formData.append('uid', generateLocalFileUid(file));
		await client<StorageObjectEntity>({
			method: 'post',
			url: '/api/storage/upload',
			baseURL: env.NEXT_PUBLIC_API_URL,
			headers: {
				'Content-Type': 'multipart/form-data',
			},
			data: formData,
		}).then(({ data }) =>
			updateAvatar({ id: userId, data: { avatarId: data.id } }),
		);
	}

	if (loading) {
		return <Spin />;
	}

	return (
		<AvatarEditable
			currentAvatarBlobUrl={avatarUrl}
			onChange={onChange}
			large={large}
			loading={isPending}
			iconOnHover={iconOnHover}
		/>
	);
}
