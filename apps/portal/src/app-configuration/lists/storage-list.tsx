import { File, Folder } from '@gravity-ui/icons';
import { Icon } from '@gravity-ui/uikit';
import {
	type FieldValues,
	type UseControllerProps,
	useController,
} from '@manage-easy/hook-forms';
import { useGetAllStorageItems } from '@manage-easy/sdk/hooks/storage';
import { Show } from '@manage-easy/ui';
import { Command } from 'cmdk';
import { useRouter } from 'next/navigation';
import { Fragment } from 'react';
import { Virtuoso } from 'react-virtuoso';

export type StorageListProps<T extends FieldValues = FieldValues> =
	UseControllerProps<T> & {
		multiple?: boolean;
		onSuccess?: () => void;
	};

export function StorageList<T extends FieldValues = FieldValues>({
	name,
	control,
	defaultValue,
	rules,
	shouldUnregister,
	multiple = false,
	onSuccess,
}: StorageListProps<T>) {
	const router = useRouter();
	const { data, isLoading } = useGetAllStorageItems();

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
		value: multiple
			? // @ts-ignore
				field.value.map((e) => e.toString())
			: field.value === null || !field.value
				? []
				: [field.value.toString()],
		onBlur: field.onBlur,
		onUpdate: (values: string[]) => {
			if (multiple) {
				field.onChange(values);
			} else {
				field.onChange(values.length > 0 ? values[0] : null);
			}
		},
	};

	return (
		<div className="raycast max-md:!w-[90vw]">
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
					<Virtuoso
						className="h-[350px]!"
						data={data ?? []}
						// overscan={200}
						itemContent={(_, item) => (
							<Fragment key={`${item.type}-${item.id}`}>
								<Command.Item
									value={`${item.type}-${item.id}`}
									keywords={[item.title]}
									onSelect={() => {
										const itemKey = `${item.type}-${item.id}`;
										if (multiple) {
											props.onUpdate([...props.value, itemKey]);
										} else {
											props.onUpdate([itemKey]);
											if (item.type === 'folder') {
												router.push(`/storage?folderId=${item.id}`);
											}
											if (item.type === 'file') {
												const folderId = data?.find(
													(el) => el.id === item.id && el.type === 'file',
												)?.folderId;
												router.push(`/storage?folderId=${folderId}`);
											}
											onSuccess?.();
										}
									}}
									disabled={props.disabled}
								>
									<Icon
										data={item.type === 'folder' ? Folder : File}
										size={24}
									/>
									<span>{item.title}</span>
								</Command.Item>
							</Fragment>
						)}
					/>
				</Command.List>

				<Show when={props.errorMessage}>
					<div className="error-message">{props.errorMessage}</div>
				</Show>

				<div cmdk-raycast-footer="" className="flex items-center justify-end">
					<button cmdk-raycast-open-trigger="" type="button">
						Открыть
						<kbd>↵</kbd>
					</button>
				</div>
			</Command>
		</div>
	);
}
