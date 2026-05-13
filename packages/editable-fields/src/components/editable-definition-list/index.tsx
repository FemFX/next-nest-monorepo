import { Fragment, type ReactNode, useMemo } from 'react';

import { DefinitionList, Text } from '@gravity-ui/uikit';
import type {
	DefinitionListItemProps,
	DefinitionListProps,
} from '@gravity-ui/uikit';

import type { Path } from '../../types';
import { createEditableListField } from '../../utils/create-editable-list-field';
import {
	EditableProvider,
	type EditableProviderProps,
} from '../providers/editable';

type DefinitionListSingleItem = DefinitionListItemProps & {
	hidden?: boolean;
};

interface DefinitionListGroupBase {
	label: ReactNode;
	items?: DefinitionListSingleItem[];
}

type DefinitionListSingleEditableItem<T> = {
	name: string;
	content?: ReactNode | string | boolean;
	form: ReactNode;
	hidden?: boolean;
	paths: Path<T>[];
};

export interface DefinitionListGroup<T> {
	label: ReactNode;
	items?: (DefinitionListSingleItem | DefinitionListSingleEditableItem<T>)[];
}

export type DefinitionListItem<T> =
	| DefinitionListSingleItem
	| DefinitionListSingleEditableItem<T>
	| DefinitionListGroup<T>;

export function EditableDefinitionList<T>({
	entity,
	onSave,
	isLoading,
	items,
	nameMaxWidth,
	...props
}: Omit<EditableProviderProps<T>, 'children'> &
	Omit<DefinitionListProps, 'children'> & {
		items: DefinitionListItem<T>[];
	}) {
	const processedItems = useMemo(
		() => items.map(processItem<T>).filter((e) => e !== null),
		[items],
	);

	return (
		<EditableProvider entity={entity} onSave={onSave} isLoading={isLoading}>
			<DefinitionList nameMaxWidth={nameMaxWidth || 225} {...props}>
				{processedItems.map((item, i) => {
					if ('items' in item) {
						const group = item as DefinitionListGroupBase;

						return (
							<Fragment key={i}>
								<div className="mt-[var(--g-spacing-5)] first:mt-0">
									<Text variant="subheader-1" color="complementary">
										{group.label}
									</Text>
								</div>
								{group.items?.map((item, j) => (
									<DefinitionList.Item key={`${i}-${j}`} {...item}>
										{/* @ts-ignore */}
										{item.children || (item.content as ReactNode)}
									</DefinitionList.Item>
								))}
							</Fragment>
						);
					}

					const single = item as DefinitionListSingleItem;

					return (
						<DefinitionList.Item key={i} {...single}>
							{/* @ts-ignore */}
							{single.children || (item.content as ReactNode)}
						</DefinitionList.Item>
					);
				})}
			</DefinitionList>
		</EditableProvider>
	);
}

function processItem<T>(
	item: DefinitionListItem<T>,
): DefinitionListSingleItem | DefinitionListGroupBase | null {
	if ('items' in item) {
		return {
			label: item.label,
			items: item.items
				?.filter((e) => !e.hidden)
				.map((subItem) =>
					'form' in subItem && typeof subItem.form !== 'undefined'
						? createEditableListField({
								title: subItem.name,
								field: !subItem.content ? '—' : subItem.content,
								form: subItem.form,
								paths: subItem.paths,
							})
						: ({
								...subItem,
								// @ts-ignore
								children: subItem.children || subItem.content,
							} as DefinitionListSingleItem),
				),
		};
	}

	if ('hidden' in item && item.hidden) {
		return null;
	}

	if ('form' in item && typeof item.form !== 'undefined') {
		return createEditableListField({
			title: item.name,
			field: !item.content ? '—' : item.content,
			form: item.form,
			paths: item.paths,
		});
	}

	return item as DefinitionListSingleItem;
}
