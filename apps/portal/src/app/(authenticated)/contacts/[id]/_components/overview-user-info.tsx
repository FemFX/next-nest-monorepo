'use client';
import { roleMapper, roleOptions } from '@/app-configuration/mappers/role';
import { Link } from '@/components/ui/link';
import {
	EditableDefinitionList,
	PhoneEditableField,
	SelectEditableField,
	SwitchEditableField,
	TextInputEditableField,
} from '@manage-easy/editable-fields';
import { useGetUser, useUpdateUser } from '@manage-easy/sdk/hooks/users';
import type { UserEntity } from '@manage-easy/sdk/types';
import { formatPhoneNumber } from '@manage-easy/utils';
import { useCallback } from 'react';

export function OverviewUserInfo({
	userId,
	isProfile,
}: { userId: number; isProfile?: boolean }) {
	const { data: user } = useGetUser(userId);

	const { mutateAsync: updateUser, isPending: isPendingUser } = useUpdateUser();

	const onSaveUser = useCallback(
		async (values: Partial<UserEntity>) => {
			await updateUser({
				id: userId,
				data: values,
			});
		},
		[updateUser, userId],
	);

	if (!user) {
		return null;
	}

	return (
		<EditableDefinitionList
			responsive
			entity={user}
			onSave={onSaveUser}
			isLoading={isPendingUser}
			items={[
				{
					name: 'Отображаемое имя',
					content: user.displayName,
					form: <TextInputEditableField<UserEntity> path="displayName" />,
					paths: ['displayName'],
				},
				{
					name: 'Email',
					copyText: user.email ?? undefined,
					content: user.email ? (
						<Link href={`mailto:${user.email}`}>{user.email}</Link>
					) : undefined,
					form: <TextInputEditableField<UserEntity> path="email" />,
					paths: ['email'],
				},
				{
					name: 'Телефон',
					content: user.phone ? (
						<Link href={`tel:${user.phone}`}>
							{formatPhoneNumber(user.phone)}
						</Link>
					) : undefined,
					copyText: user.phone ?? undefined,
					form: <PhoneEditableField<UserEntity> path="phone" />,
					paths: ['phone'],
				},
				{
					name: 'Роль',
					content: user.role ? roleMapper[user.role] : undefined,
					form: !isProfile ? (
						<SelectEditableField<UserEntity>
							options={roleOptions}
							path="role"
						/>
					) : undefined,
					paths: !isProfile ? ['role'] : undefined,
				},
				{
					name: 'Заблокирован',
					content: user.isBanned ? 'Да' : 'Нет',
					form: <SwitchEditableField<UserEntity> path="isBanned" />,
					paths: ['isBanned'],
					hidden: isProfile,
				},
			]}
		/>
	);
}
