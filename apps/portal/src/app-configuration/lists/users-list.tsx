import { Fragment } from 'react';

import {
	type FieldValues,
	type UseControllerProps,
	useController,
} from '@manage-easy/hook-forms';
import { useGetUsers } from '@manage-easy/sdk/hooks/users';
import type { Role, UserEntity } from '@manage-easy/sdk/types';
import { For, Show } from '@manage-easy/ui';
import { Command } from 'cmdk';

import { roleMapper } from '@/app-configuration/mappers/role';
import { PersonaLabel } from '@/components/ui/persona-label';
import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { Button } from '@gravity-ui/uikit';
import { useHotkeys } from '@mantine/hooks';

const CreateUserModal = dynamicComponent(
	() =>
		import('@/app-configuration/modals/create-user').then(
			(e) => e.CreateUserModal,
		),
	{ ssr: false },
);

export type UsersListProps<T extends FieldValues = FieldValues> =
	UseControllerProps<T> & {
		multiple?: boolean;
		onSubmit?: () => void;
		projectId?: number;
		architecturalProjectId?: number;
	};

export function UsersList<T extends FieldValues = FieldValues>({
	name,
	control,
	defaultValue,
	rules,
	shouldUnregister,
	multiple,
	onSubmit,
	projectId,
	architecturalProjectId,
}: UsersListProps<T>) {
	const { field, fieldState } = useController<T>({
		name,
		control,
		defaultValue,
		rules,
		shouldUnregister,
	});

	const { data, isLoading } = useGetUsers({
		excludeWithProjectId: projectId,
		excludeWithArchitecturalProjectId: architecturalProjectId,
	});

	const groups = groupUsersByRole(data ?? []);

	const props = {
		disabled: field.disabled,
		errorMessage: fieldState.error?.message,
		multiple,
		name: field.name,
		validationState: fieldState.error ? 'invalid' : undefined,
		value: multiple
			? // @ts-ignore
				field.value.map((e) => e.toString())
			: field.value === null || !field.value
				? []
				: [field.value.toString()],
		onBlur: field.onBlur,
		onUpdate: (values: string[]) => {
			if (multiple) {
				field.onChange(values.map((value) => Number(value)));
			} else {
				if (values.length === 0) {
					field.onChange(null);
				}
				field.onChange(values[0] ? Number(values[0]) : null);
			}
		},
	};

	useHotkeys([
		['mod+K', () => NiceModal.show(CreateUserModal)],
		['ctrl+K', () => NiceModal.show(CreateUserModal)],
	]);

	return (
		<div className="raycast">
			<Command className="max-w-none!">
				<div cmdk-raycast-top-shine="" />
				<Command.Input
					autoFocus
					placeholder="Поиск..."
					disabled={props.disabled}
				/>
				<hr cmdk-raycast-loader="" />
				<Command.List>
					<Show when={!isLoading}>
						<Command.Empty>Ничего не найдено</Command.Empty>
					</Show>
					<Show when={isLoading}>
						<Command.Loading>Загрузка пользователей...</Command.Loading>
					</Show>
					<For each={groups}>
						{(group, index) => (
							<Fragment key={group.role}>
								<Command.Group heading={roleMapper[group.role]}>
									<For each={group.users}>
										{(user) => (
											<Command.Item
												key={user.id}
												value={user.id.toString()}
												keywords={[
													user.displayName,
													roleMapper[user.role],
													...(user.email ? [user.email] : []),
													...(user.phone ? [user.phone] : []),
												]}
												onSelect={() => {
													if (multiple) {
														props.onUpdate([
															...field.value,
															user.id.toString(),
														]);
													} else {
														props.onUpdate([user.id.toString()]);
														onSubmit?.();
													}
												}}
												disabled={props.disabled}
											>
												<PersonaLabel
													id={user.id}
													avatar={user.avatarId || undefined}
													name={user.displayName}
													view="clear"
												/>
												<span cmdk-raycast-meta="">
													{roleMapper[user.role]}
												</span>
											</Command.Item>
										)}
									</For>
								</Command.Group>
								{index !== groups.length - 1 && <Command.Separator />}
							</Fragment>
						)}
					</For>
				</Command.List>

				<Show when={props.errorMessage}>
					<div className="error-message">
						{props.errorMessage} {/* Отображаем сообщение об ошибке */}
					</div>
				</Show>

				<div
					cmdk-raycast-footer=""
					className="flex items-center justify-end gap-1.5"
				>
					<Button cmdk-raycast-open-trigger="">
						<span className="flex items-center">
							Выбрать пользователя
							<kbd>↵</kbd>
						</span>
					</Button>
					<Button
						onClick={() => NiceModal.show(CreateUserModal)}
						cmdk-raycast-open-trigger=""
						className="inline-flex text-sm"
					>
						<div className="flex items-center gap-1">
							Создать
							<kbd className="h-5select-none pointer-events-none inline-flex items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100">
								<span className="text-xs">⌘</span>
							</kbd>
							<kbd className="h-5select-none pointer-events-none inline-flex items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100">
								<span className="text-xs">K</span>
							</kbd>
						</div>
					</Button>
				</div>
			</Command>
		</div>
	);
}

function groupUsersByRole(users: UserEntity[]): UsersGroup[] {
	const roleMap = users.reduce(
		(acc, user) => {
			const { role } = user;
			if (!acc[role]) {
				acc[role] = [];
			}
			acc[role].push(user);
			return acc;
		},
		{} as Record<Role, UserEntity[]>,
	);

	return (Object.keys(roleMap) as Role[]).map((role) => ({
		role,
		users: roleMap[role],
	}));
}

type UsersGroup = {
	role: Role;
	users: UserEntity[];
};
