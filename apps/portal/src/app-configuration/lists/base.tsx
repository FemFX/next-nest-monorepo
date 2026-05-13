import { Button } from '@gravity-ui/uikit';
import {
	type FieldValues,
	type UseControllerProps,
	useController,
} from '@manage-easy/hook-forms';
import { For, Show } from '@manage-easy/ui';
import { useHotkeys } from '@mantine/hooks';
import { Command } from 'cmdk';
import { Fragment } from 'react';

export type ListProps<T extends FieldValues = FieldValues> =
	UseControllerProps<T> & {
		multiple?: boolean;
		onSubmit?: () => void;
	};

export type SelectableListProps<
	T extends FieldValues = FieldValues,
	// biome-ignore lint/suspicious/noExplicitAny: <explanation>
	ItemType = any,
> = UseControllerProps<T> & {
	multiple?: boolean;
	onSubmit?: () => void;
	data: ItemType[] | undefined;
	isLoading: boolean;
	getItemKey: (item: ItemType) => string | number;
	getItemLabel: (item: ItemType) => string;
	getItemKeywords?: (item: ItemType) => string[];
	isNumber?: boolean;
	onActionClick?: () => void;
};

export function SelectableList<
	T extends FieldValues = FieldValues,
	// biome-ignore lint/suspicious/noExplicitAny: <explanation>
	ItemType = any,
>({
	name,
	control,
	defaultValue,
	rules,
	shouldUnregister,
	multiple,
	onSubmit,
	data,
	isLoading,
	getItemKey,
	getItemLabel,
	getItemKeywords = () => [],
	isNumber = true,
	onActionClick = () => {},
}: SelectableListProps<T, ItemType>) {
	const { field, fieldState } = useController<T>({
		name,
		control,
		defaultValue,
		rules,
		shouldUnregister,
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
				if (isNumber) {
					field.onChange(values.map((value) => Number(value)));
				} else {
					field.onChange(values);
				}
			} else {
				if (values.length === 0) {
					field.onChange(null);
				} else {
					if (isNumber) {
						field.onChange(Number(values[0]));
					} else {
						field.onChange(values[0]);
					}
				}
			}
		},
	};
	useHotkeys([
		['ctrl+K', () => onActionClick()],
		['mod+K', () => onActionClick()],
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
						<Command.Loading>Загрузка данных...</Command.Loading>
					</Show>
					<For each={data ?? []}>
						{(item) => (
							<Fragment key={getItemKey(item)}>
								<Command.Item
									value={getItemKey(item).toString()}
									keywords={getItemKeywords(item)}
									onSelect={() => {
										if (multiple) {
											props.onUpdate([
												...field.value,
												getItemKey(item).toString(),
											]);
										} else {
											props.onUpdate([getItemKey(item).toString()]);
											onSubmit?.();
										}
									}}
									disabled={props.disabled}
								>
									<span>{getItemLabel(item)}</span>
								</Command.Item>
							</Fragment>
						)}
					</For>
				</Command.List>

				<Show when={props.errorMessage}>
					<div className="error-message">{props.errorMessage}</div>
				</Show>

				<div
					cmdk-raycast-footer=""
					className="flex items-center justify-end gap-1.5"
				>
					<Button cmdk-raycast-open-trigger="">
						<span className="flex items-center">
							Выбрать
							<kbd>↵</kbd>
						</span>
					</Button>
					<Button
						onClick={() => onActionClick()}
						cmdk-raycast-open-trigger=""
						className="inline-flex cursor-pointer text-sm"
					>
						<span className="flex items-center gap-1">
							Создать
							<kbd className="h-5select-none pointer-events-none inline-flex items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100">
								<span className="text-xs">⌘</span>
							</kbd>
							<kbd className="h-5select-none pointer-events-none inline-flex items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100">
								<span className="text-xs">K</span>
							</kbd>
						</span>
					</Button>
				</div>
			</Command>
		</div>
	);
}
