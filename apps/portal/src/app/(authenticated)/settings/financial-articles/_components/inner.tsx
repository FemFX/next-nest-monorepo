'use client';
import { CreateTransactionCategoryButton } from '@/app-configuration/create-buttons/create-transaction-category-button';
import { TransactionKindLabel } from '@/app-configuration/labels/transaction-category';
import { transactionCategoryMapper } from '@/app-configuration/mappers/transaction-category';
import { Card } from '@/components/ui/card';
import { Link } from '@/components/ui/link';
import { routes } from '@/lib/routes';
// import { useTable } from '@gravity-ui/table';
import { Text } from '@gravity-ui/uikit';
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

interface TreeItemProps {
	item: FinancialArticleEntity;
	// biome-ignore lint/suspicious/noExplicitAny: <explanation>
	[key: string]: any;
}

const buildTree = (data: FinancialArticleEntity[]) => {
	const mappedData = new Map<
		number,
		FinancialArticleEntity & { children: FinancialArticleEntity[] }
	>();

	// biome-ignore lint/complexity/noForEach: <explanation>
	data.forEach((item) => {
		mappedData.set(item.id, { ...item, children: [] });
	});

	// biome-ignore lint/complexity/noForEach: <explanation>
	data.forEach((item) => {
		if (item.parentId) {
			const parent = mappedData.get(item.parentId);
			if (parent) {
				parent.children.push(mappedData.get(item.id) as FinancialArticleEntity);
			}
		}
	});

	return Array.from(mappedData.values()).filter((item) => !item.parentId);
};

export const TransactionCategoriesPageInner = () => {
	const { data: items, isLoading } = useGetFinancialArticles({});

	if (!items) return null;
	const data = items;

	const incomeArticles = data
		.filter((item) => item.type === TransactionType.Income)
		.sort((a, b) => a.order - b.order);
	const outcomeArticles = data
		.filter((item) => item.type === TransactionType.Outcome)
		.sort((a, b) => a.order - b.order);

	return (
		<Card
			view="raised"
			className="size-full flex flex-col gap-[24px] overflow-hidden bg-white px-[24px] py-[20px]"
		>
			<ScrollArea className="h-[600px]!">
				<Table
					title="Поступления"
					items={incomeArticles}
					type={TransactionType.Income}
				/>
				<Table
					title="Расходы"
					items={outcomeArticles}
					type={TransactionType.Outcome}
				/>
			</ScrollArea>
		</Card>
	);
};

function flattenTree(
	nodes: TreeItems<FinancialArticleEntity | CategoryGroup>,
	parentInfo: {
		parentId: number | null;
		currentCategory: TransactionCategory;
	} | null = null,
	result: FinancialArticleEntity[] = [],
): FinancialArticleEntity[] {
	nodes.forEach((node, index) => {
		if (typeof node.id === 'number') {
			const article = {
				...node,
				order: index,
				parentId: parentInfo?.parentId || null,
				category: parentInfo?.currentCategory || node.category,
			} as FinancialArticleEntity;

			result.push(article);

			if (node.children) {
				flattenTree(
					node.children,
					{
						parentId: article.id,
						currentCategory: article.category,
					},
					result,
				);
			}
		} else {
			const group = node as CategoryGroup;
			if (group.children) {
				flattenTree(
					group.children,
					{
						parentId: null,
						currentCategory: group.category,
					},
					result,
				);
			}
		}
	});

	return result;
}
interface CategoryGroup {
	id: string;
	title: string;
	category: TransactionCategory;
	type: TransactionType;
	children: FinancialArticleEntity[];
}

function Table({
	items,
	title,
	type,
}: { items: FinancialArticleEntity[]; title: string; type: TransactionType }) {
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

	// const table = useTable({
	// 	columns: [
	// 		{
	// 			accessorKey: 'title',
	// 			header: 'title',
	// 		},
	// 	],
	// 	data: items,
	// });

	const handleItemsChange = useCallback(
		async (newItems: TreeItems<FinancialArticleEntity | CategoryGroup>) => {
			const articles = flattenTree(newItems);

			const updateData = articles.map((article) => ({
				id: article.id,
				order: article.order,
				category: article.category,
				parentId: article.parentId,
			}));

			// biome-ignore lint/suspicious/noExplicitAny: <explanation>
			await reorderFinancialArticles({ data: updateData as any });

			setCategoryGroups((prev) =>
				filteredCategories.map((category) => ({
					id: `category-${category}-${type}`,
					title: transactionCategoryMapper[category],
					category,
					type,
					children: articles
						.filter(
							(a) =>
								a.category === category &&
								a.type === type &&
								a.parentId === null,
						)
						.sort((a, b) => a.order - b.order),
				})),
			);
		},
		[reorderFinancialArticles, type, filteredCategories],
	);
	return (
		<Card
			view="raised"
			className="size-full flex flex-col gap-[12px] overflow-hidden border px-[24px] py-[20px]"
		>
			<Text variant="header-1" className="flex items-center gap-2">
				{title}
				<CreateTransactionCategoryButton size="s" hideText type={type} />
			</Text>
			<div className="flex flex-col">
				<div className="sticky top-0 z-10 flex w-full border-b bg-gray-50">
					<div className="w-16" />
					<div className="flex-[3] p-4 font-medium">Название</div>
					<div className="flex-[4] p-4 font-medium">Описание</div>
					<div className="flex-[2] p-4 font-medium">Вид деятельности</div>
					<div className="flex-[2] p-4 font-medium">Категория</div>
				</div>
				<div className="flex flex-col divide-y">
					<SortableTree
						items={categoryGroups}
						onItemsChanged={handleItemsChange}
						{
							/*
							 * You need to pass the component rendering a single item via TreeItemComponent props.
							 * This component will receive the data via `props.item`.
							 * In this example we inline the component, but in reality you should extract it into a const.
							 */ ...{}
						}
						TreeItemComponent={forwardRef<HTMLTableRowElement, TreeItemProps>(
							(props, ref) => {
								const { item } = props;
								const isCategoryGroup = typeof item.id === 'string';
								return (
									// @ts-ignore
									<SimpleTreeItemWrapper
										{...props}
										ref={ref}
										showDragHandle={!isCategoryGroup}
										hideCollapseButton={isCategoryGroup}
										disableInteraction={isCategoryGroup}
										className={cn({
											'bg-gray-300': isCategoryGroup,
										})}
									>
										<div
											onDoubleClick={() =>
												router.push(routes.financeCategory(item.id))
											}
											className={cn('flex w-full items-center', {
												'hover:bg-gray-50': !isCategoryGroup,
											})}
										>
											<div className="flex-[3] p-4">
												{isCategoryGroup ? (
													item.title
												) : (
													<Link href={routes.financeCategory(item.id)}>
														{item.title}
													</Link>
												)}
											</div>
											<div className="flex-[4] p-4">{item.description}</div>
											<div className="flex-[2] p-4">
												{!isCategoryGroup ? (
													<TransactionKindLabel value={item.kind} />
												) : null}
											</div>
											<div className="flex-[2] p-4">
												{!isCategoryGroup
													? transactionCategoryMapper[
															item.category as TransactionCategory
														]
													: null}
											</div>
										</div>
									</SimpleTreeItemWrapper>
								);
							},
						)}
					/>
				</div>
			</div>
		</Card>
	);
}
const categoryTypeMap: Record<TransactionCategory, ('Income' | 'Outcome')[]> = {
	[TransactionCategory.Revenue]: ['Income'],

	[TransactionCategory.DirectCosts]: ['Outcome'],

	[TransactionCategory.IndirectCosts]: ['Outcome'],

	[TransactionCategory.BeforeNetProfit]: ['Outcome'],

	[TransactionCategory.AfterNetProfit]: ['Outcome'],

	[TransactionCategory.Other]: ['Income', 'Outcome'],

	[TransactionCategory.Exclude]: ['Income', 'Outcome'],
};
