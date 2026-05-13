'use client';
import { CreateTransactionCategoryButton } from '@/app-configuration/create-buttons/create-transaction-category-button';
import { TransactionKindLabel } from '@/app-configuration/labels/transaction-category';
import { transactionCategoryMapper } from '@/app-configuration/mappers/transaction-category';

import { Card } from '@/components/ui/card';
import { Link } from '@/components/ui/link';
import { routes } from '@/lib/routes';
import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { Eye, TrashBin } from '@gravity-ui/icons';
import { DropdownMenu, Icon, Text } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import {
	useGetFinancialArticles,
	useReorderFinancialArticles,
} from '@manage-easy/sdk/hooks/financialArticles';
import {
	FinancialArticleEntity,
	TransactionCategory,
	TransactionType,
} from '@manage-easy/sdk/types';
import { ScrollArea } from '@manage-easy/ui';
import {
	SimpleTreeItemWrapper,
	SortableTree,
	TreeItems,
} from 'dnd-kit-sortable-tree';
import { useRouter } from 'next/navigation';
import { forwardRef, useCallback, useEffect, useState } from 'react';

const DeleteTransactionCategoryDialog = dynamicComponent(
	() =>
		import('@/app-configuration/modals/delete-transaction-category').then(
			(e) => e.DeleteTransactionCategoryDialog,
		),
	{ ssr: false },
);
interface TreeItemProps {
	item: FinancialArticleEntity | CategoryGroup;
	// biome-ignore lint/suspicious/noExplicitAny: <explanation>
	[key: string]: any;
}

const buildTree = (data: FinancialArticleEntity[]) => {
	return data
		.filter((item) => !item.parentId)
		.sort((a, b) => a.order - b.order);
};

interface CategoryGroup {
	id: string;
	title: string;
	category: TransactionCategory;
	type: TransactionType;
	children: FinancialArticleEntity[];
}

const flattenTree = (
	nodes: TreeItems<FinancialArticleEntity | CategoryGroup>,
): FinancialArticleEntity[] => {
	const result: FinancialArticleEntity[] = [];

	// biome-ignore lint/complexity/noForEach: <explanation>
	nodes.forEach((node) => {
		if (typeof node.id === 'string') {
			const group = node as CategoryGroup;
			group.children.forEach((child, index) => {
				result.push({
					...child,
					order: index,
					category: group.category,
				});
			});
		}
	});

	return result;
};

const categoryTypeMap: Record<TransactionCategory, ('Income' | 'Outcome')[]> = {
	[TransactionCategory.Revenue]: ['Income'],
	[TransactionCategory.DirectCosts]: ['Outcome'],
	[TransactionCategory.IndirectCosts]: ['Outcome'],
	[TransactionCategory.BeforeNetProfit]: ['Outcome'],
	[TransactionCategory.AfterNetProfit]: ['Outcome'],
	[TransactionCategory.Other]: ['Income', 'Outcome'],
	[TransactionCategory.Exclude]: ['Income', 'Outcome'],
};

export const TransactionCategoriesPageInner = () => {
	const router = useRouter();
	const { data: items, isLoading } = useGetFinancialArticles({});

	if (!items) return null;
	const data = buildTree(items);

	const incomeArticles = data.filter(
		(item) => item.type === TransactionType.Income,
	);
	const outcomeArticles = data.filter(
		(item) => item.type === TransactionType.Outcome,
	);

	return (
		<Card
			view="raised"
			className="size-full flex flex-col gap-[24px] overflow-hidden bg-white px-[24px] py-[20px]"
		>
			<ScrollArea className="h-full!">
				<CategoryTable
					title="Поступления"
					items={incomeArticles}
					type={TransactionType.Income}
				/>
				<CategoryTable
					title="Расходы"
					items={outcomeArticles}
					type={TransactionType.Outcome}
				/>
			</ScrollArea>
		</Card>
	);
};

const CategoryTable = ({
	items,
	title,
	type,
}: {
	items: FinancialArticleEntity[];
	title: string;
	type: TransactionType;
}) => {
	const router = useRouter();
	const { mutateAsync: reorderFinancialArticles } =
		useReorderFinancialArticles();

	const filteredCategories = Object.values(TransactionCategory).filter(
		(category) =>
			categoryTypeMap[category].includes(type as 'Income' | 'Outcome'),
	);

	const [categoryGroups, setCategoryGroups] = useState<CategoryGroup[]>(() => {
		return filteredCategories.map((category) => ({
			id: `category-${category}-${type}`,
			title: transactionCategoryMapper[category],
			category,
			type,
			children: items.filter((item) => item.category === category),
		}));
	});

	useEffect(() => {
		setCategoryGroups((prev) =>
			prev.map((group) => ({
				...group,
				children: items.filter(
					(item) =>
						item.category === group.category && item.type === group.type,
				),
			})),
		);
	}, [items]);

	const handleItemsChange = useCallback(
		async (newItems: TreeItems<FinancialArticleEntity | CategoryGroup>) => {
			const articles = flattenTree(newItems);
			const updateData = articles.map(({ id, order, category }) => ({
				id,
				order,
				category,
			}));

			// biome-ignore lint/suspicious/noExplicitAny: <explanation>
			await reorderFinancialArticles({ data: updateData as any });

			setCategoryGroups((prev) =>
				prev.map((group) => ({
					...group,
					children: articles.filter(
						(a) => a.category === group.category && a.type === group.type,
					),
				})),
			);
		},
		[reorderFinancialArticles],
	);

	return (
		<Card
			view="clear"
			className="size-full mb-4 flex flex-col gap-[12px] overflow-hidden border px-[24px] py-[20px]"
		>
			<Text variant="header-1" className="flex items-center gap-2">
				{title}
				<CreateTransactionCategoryButton size="s" hideText type={type} />
			</Text>
			<div className="flex flex-col">
				{/* <div className="sticky top-0 z-10 flex w-full border-b bg-gray-50">
					<div className="w-16" />
					<div className="flex-[3] p-4 font-medium">Название</div>
					<div className="flex-[4] p-4 font-medium">Описание</div>
					<div className="flex-[2] p-4 font-medium">Вид деятельности</div>
					<div className="flex-[2] p-4 font-medium">Категория</div>
				</div> */}
				<div className="flex flex-col divide-y">
					<SortableTree
						items={categoryGroups}
						onItemsChanged={handleItemsChange}
						indentationWidth={0}
						TreeItemComponent={forwardRef<HTMLDivElement, TreeItemProps>(
							({ item, ...props }, ref) => {
								const isCategoryGroup = typeof item.id === 'string';

								return (
									// @ts-ignore
									<SimpleTreeItemWrapper
										{...props}
										ref={ref}
										showDragHandle={!isCategoryGroup}
										hideCollapseButton
										disableSorting={isCategoryGroup}
										onCollapse={isCategoryGroup ? undefined : props.onCollapse}
										// disableInteraction={isCategoryGroup}
										contentClassName="border-none!"
										className={cn('border-none!', {
											'hover:bg-gray-50': !isCategoryGroup,
										})}
									>
										<Card
											view={isCategoryGroup ? 'clear' : undefined}
											onPointerDown={(e) => {
												if (isCategoryGroup) {
													e.preventDefault();
													e.stopPropagation();
												}
											}}
											onDoubleClick={() =>
												!isCategoryGroup &&
												router.push(routes.financeCategory(item.id as number))
											}
											className="flex w-full items-center"
										>
											<div className="flex-[3] p-4">
												{isCategoryGroup ? (
													<div className="flex items-center gap-2">
														<Text variant="subheader-2">{item.title}</Text>
														<CreateTransactionCategoryButton
															size="s"
															hideText
															type={type}
															category={item.category}
														/>
													</div>
												) : (
													<Link
														href={routes.financeCategory(item.id as number)}
													>
														{(item as FinancialArticleEntity).title}
													</Link>
												)}
											</div>
											<div className="flex-[4] p-4">
												{!isCategoryGroup &&
													(item as FinancialArticleEntity).description}
											</div>
											<div className="flex-[2] p-4">
												{!isCategoryGroup && (
													<TransactionKindLabel
														value={(item as FinancialArticleEntity).kind}
													/>
												)}
											</div>
											{!isCategoryGroup && (
												<div className="p-4">
													<DropdownMenu
														items={[
															{
																text: 'Открыть',
																iconStart: <Icon data={Eye} size={15} />,
																action: () =>
																	router.push(
																		routes.financeCategory(item.id as number),
																	),
															},
															{
																text: 'Удалить',
																theme: 'danger' as const,
																// hidden: !ability.can('delete', 'UnitMeasure'),
																iconStart: <Icon data={TrashBin} size={15} />,
																action: () =>
																	NiceModal.show(
																		DeleteTransactionCategoryDialog,
																		{
																			transactionCategoryId: item.id,
																		},
																	),
															},
														]}
													/>
												</div>
											)}
											{/* <div className="flex-[2] p-4">
												{!isCategoryGroup
													? transactionCategoryMapper[
															(item as FinancialArticleEntity).category
														]
													: null}
											</div> */}
										</Card>
									</SimpleTreeItemWrapper>
								);
							},
						)}
					/>
				</div>
			</div>
		</Card>
	);
};
