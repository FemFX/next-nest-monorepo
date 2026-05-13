import { Fragment } from 'react';

import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { Button } from '@gravity-ui/uikit';
import {
	type FieldValues,
	type UseControllerProps,
	useController,
} from '@manage-easy/hook-forms';
import { useGetContactsOptions } from '@manage-easy/sdk/hooks/contacts';
import { For, Show } from '@manage-easy/ui';
import { useHotkeys } from '@mantine/hooks';
import { Command } from 'cmdk';

const CreateContactModal = dynamicComponent(
	() =>
		import('@/app-configuration/modals/create-contact').then(
			(e) => e.CreateContactModal,
		),
	{ ssr: false },
);

export type ContactsListProps<T extends FieldValues = FieldValues> =
	UseControllerProps<T> & {
		multiple?: boolean;
		onSubmit?: () => void;
		taskId?: number;
	};

export function ContactsList<T extends FieldValues = FieldValues>({
	name,
	control,
	defaultValue,
	rules,
	shouldUnregister,
	multiple,
	onSubmit,
	taskId,
}: ContactsListProps<T>) {
	const { field, fieldState } = useController<T>({
		name,
		control,
		defaultValue,
		rules,
		shouldUnregister,
	});

	const { data, isLoading } = useGetContactsOptions({
		excludeWithTaskId: taskId,
	});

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
		['mod+K', () => NiceModal.show(CreateContactModal)],
		['ctrl+K', () => NiceModal.show(CreateContactModal)],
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
						<Command.Loading>Загрузка контактов...</Command.Loading>
					</Show>
					<For each={data}>
						{(contact) => (
							<Fragment key={contact.value}>
								<Command.Item
									key={contact.value}
									value={contact.value}
									keywords={[contact.content]}
									onSelect={() => {
										if (multiple) {
											props.onUpdate([...field.value, contact.value]);
										} else {
											props.onUpdate([contact.value]);
											onSubmit?.();
										}
									}}
									disabled={props.disabled}
								>
									{/* <PersonaLabel
                    avatar={contact.avatar}
                    name={contact.displayName}
                    view="clear"
                  /> */}
									<span>{contact.content}</span>
								</Command.Item>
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
							Выбрать контакт
							<kbd>↵</kbd>
						</span>
					</Button>
					<Button
						onClick={() => NiceModal.show(CreateContactModal)}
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
