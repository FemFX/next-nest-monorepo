import { Fragment } from 'react';

import { For, Show } from '@manage-easy/ui';
import { Command } from 'cmdk';

import { PersonaLabel } from './persona-label';

export type GenericListProps<T> = {
	data: T[];
	isLoading: boolean;
	multiple?: boolean;
	groupMapper: (item: T) => string;
	onItemSelect: (id: string) => void;
	getItemValue: (item: T) => string;
	getItemKeywords: (item: T) => string[];
	getItemLabel: (item: T) => string;
	errorMessage?: string;
	disabled?: boolean;
	showPersonaLabel?: boolean;
	onSubmit?: () => void;
};

export function GenericList<T>({
	data,
	isLoading,
	groupMapper,
	onItemSelect,
	getItemValue,
	getItemKeywords,
	getItemLabel,
	errorMessage,
	disabled,
	onSubmit,
	showPersonaLabel = false,
}: GenericListProps<T>) {
	const groupedData = groupItemsByMapper(data, groupMapper);

	return (
		<div className="raycast">
			<Command className="max-w-none!">
				<Command.Input autoFocus placeholder="Поиск..." disabled={disabled} />
				<Command.List>
					<Show when={!isLoading}>
						<Command.Empty>Ничего не найдено</Command.Empty>
					</Show>
					<Show when={isLoading}>
						<Command.Loading>Загрузка...</Command.Loading>
					</Show>
					<For each={groupedData}>
						{(group, index) => (
							<Fragment key={group.mapper}>
								<Command.Group heading={group.mapper}>
									<For each={group.items}>
										{(item) => (
											<Command.Item
												key={getItemValue(item)}
												value={getItemValue(item)}
												keywords={getItemKeywords(item)}
												onSelect={() => {
													onItemSelect(getItemValue(item));
													onSubmit?.();
												}}
												disabled={disabled}
											>
												<Show when={showPersonaLabel}>
													{showPersonaLabel && (
														<PersonaLabel
															// @ts-expect-error
															id={item.id}
															// @ts-expect-error
															avatar={item.avatar}
															// @ts-expect-error
															name={item.displayName}
															view="clear"
														/>
													)}
												</Show>
												{!showPersonaLabel && <span>{getItemLabel(item)}</span>}
												<span cmdk-raycast-meta="">{group.mapper}</span>
											</Command.Item>
										)}
									</For>
								</Command.Group>
								{index !== groupedData.length - 1 && <Command.Separator />}
							</Fragment>
						)}
					</For>
				</Command.List>

				<Show when={errorMessage}>
					<div className="error-message">{errorMessage}</div>
				</Show>

				<div cmdk-raycast-footer="" className="flex items-center justify-end">
					<button cmdk-raycast-open-trigger="" type="button">
						Выбрать
						<kbd>↵</kbd>
					</button>
				</div>
			</Command>
		</div>
	);
}

function groupItemsByMapper<T>(items: T[], mapper: (item: T) => string) {
	const grouped = items.reduce(
		(acc, item) => {
			const group = mapper(item);
			if (!acc[group]) acc[group] = [];
			acc[group].push(item);
			return acc;
		},
		{} as Record<string, T[]>,
	);

	return Object.keys(grouped).map((key) => ({
		mapper: key,
		items: grouped[key],
	}));
}
