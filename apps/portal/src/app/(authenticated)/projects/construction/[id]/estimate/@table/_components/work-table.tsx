'use client';
import { ChevronDown, ChevronRight } from '@gravity-ui/icons';
import { Table, useTable } from '@gravity-ui/table';
import { Icon, Text, TextInput } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import {
	useGetProjectWorks,
	useUpdateProjectWork,
} from '@manage-easy/sdk/hooks/projectsWorks';
import { ProjectStatus, ProjectWorkEntity } from '@manage-easy/sdk/types';
import { NumberInput } from '@manage-easy/ui';
import { formatPrice } from '@manage-easy/utils';
import { useClickOutside } from '@mantine/hooks';
import {
	CellContext,
	ColumnDef,
	ExpandedState,
	Row,
} from '@tanstack/table-core';
import { useMemo, useState } from 'react';

interface Item extends ProjectWorkEntity {
	subRows: Item[];
}

export const WorksTable = ({
	projectId,
	projectStatus,
}: { projectId: number; projectStatus: ProjectStatus }) => {
	const { data: works, isLoading } = useGetProjectWorks(
		{ projectId },
		{
			query: {
				select: (data) => {
					const grouped = (data ?? []).reduce(
						(acc, item) => {
							const groupKey = item.workId;
							if (!acc[groupKey]) {
								acc[groupKey] = {
									...item,
									subRows: [],
								};
							}
							acc[groupKey].subRows.push(item as Item);
							return acc;
						},
						{} as Record<number, Item>,
					);

					return Object.values(grouped)
						.map((group) => ({
							...group,
							subRows:
								group.subRows.length > 1
									? group.subRows.sort(
											(a, b) =>
												new Date(a.factStartedAt || a.startedAt).getTime() -
												new Date(b.factStartedAt || b.startedAt).getTime(),
										)
									: [],
						}))
						.sort(
							(a, b) =>
								new Date(a.factStartedAt || a.startedAt).getTime() -
								new Date(b.factStartedAt || a.startedAt).getTime(),
						);
				},
			},
		},
	);
	const data = useMemo(() => {
		if (!works) return [];

		return [...works].sort((a, b) => {
			const dateCompare =
				new Date(a.startedAt).getTime() - new Date(b.startedAt).getTime();
			if (dateCompare !== 0) return dateCompare;

			return (a.order ?? 0) - (b.order ?? 0);
		});
	}, [works]);

	const [expanded, setExpanded] = useState<ExpandedState>({});
	const getGroupTitle = (row: Row<Item>) => row.getValue<string>('title');

	const columns = useMemo(
		() =>
			[
				{
					id: 'expander',
					header: '',
					size: 50,
					cell: ({ row }) =>
						row.getCanExpand() ? (
							<button
								type="button"
								onClick={row.getToggleExpandedHandler()}
								className="ml-2 cursor-pointer"
							>
								{row.getIsExpanded() ? (
									<Icon data={ChevronDown} />
								) : (
									<Icon data={ChevronRight} />
								)}
							</button>
						) : null,
				},
				{
					id: 'title',
					header: 'Работа',
					cell: ({ row }) =>
						row.original.subRows?.length > 0 ? (
							<Text variant="subheader-1">{row.original.title}</Text>
						) : (
							row.original.title
						),
					size: 400,
				},
				{
					id: 'planVolume',
					header: 'Объем план',
					cell: (props) =>
						props.row.original.subRows?.length > 0 ? undefined : (
							<PlanVolumeCell projectStatus={projectStatus} {...props} />
						),
					size: 120,
				},
				{
					id: 'actualVolume',
					header: 'Объем факт',
					cell: (props) =>
						props.row.original.subRows?.length > 0 ? undefined : (
							<ActualVolumeCell projectStatus={projectStatus} {...props} />
						),
					size: 120,
				},
				{
					id: 'planUnitPrice',
					header: 'Цена, ед план',
					size: 120,
					cell: (props) =>
						props.row.original.subRows?.length > 0 ? undefined : (
							<PlanUnitPriceCell projectStatus={projectStatus} {...props} />
						),
				},
				{
					id: 'actualUnitPrice',
					header: 'Цена, ед факт',
					size: 120,
					cell: (props) =>
						props.row.original.subRows?.length > 0 ? undefined : (
							<ActualUnitPriceCell projectStatus={projectStatus} {...props} />
						),
				},
				{
					id: 'planAmount',
					header: 'Стоимость план',
					size: 120,
					cell: ({ row }) =>
						row.original.subRows?.length > 0
							? undefined
							: formatPrice(
									row.original.planUnitPrice * row.original.planVolume,
								),
					// footer: () =>
					// 	formatPrice(data.reduce((a, b) => a + b.unitPrice * b.volume, 0)),
				},
				{
					id: 'actualAmount',
					header: 'Стоимость факт',
					size: 120,
					cell: (props) =>
						props.row.original.subRows?.length > 0 ? undefined : (
							<ActualPriceCell projectStatus={projectStatus} {...props} />
						),
				},

				{
					id: 'comment',
					header: 'Примечание',
					cell: (props) =>
						props.row.original.subRows?.length > 0 ? undefined : (
							<CommentCell {...props} />
						),
				},
			] as ColumnDef<(typeof data)[number]>[],
		[projectStatus],
	);

	const table = useTable({
		columns,
		data,
		// getRowId: (row) => row.id.toString(),
		getSubRows: (item) => ('subRows' in item ? item.subRows : undefined),
		enableExpanding: true,
		onExpandedChange: setExpanded,
		state: {
			expanded,
		},
	});

	return (
		<div className="pt-[12px]">
			<div className="mb-[12px] max-h-[600px] overflow-x-auto overflow-y-hidden">
				<Table
					getGroupTitle={getGroupTitle}
					table={table}
					className="compare-resources-table w-full"
					withFooter
					stickyFooter
					stickyHeader
				/>
			</div>
			<Text>
				<span className="text-red-500">*</span> Для редактирования нажимайте на
				ячейки
			</Text>
		</div>
	);
};
type Props = CellContext<Item, unknown> & {
	projectStatus: ProjectStatus;
};
function PlanVolumeCell({ row, projectStatus }: Props) {
	const [isEditing, setIsEditing] = useState(false);
	const [volumeValue, setVolumeValue] = useState<number | null>(
		row.original.planVolume,
	);

	const { mutateAsync: updateVolume } = useUpdateProjectWork();

	const inputRef = useClickOutside(() => {
		setIsEditing(false);
		if (volumeValue) {
			updateVolume({ id: row.original.id, data: { volume: volumeValue } });
		} else {
			setVolumeValue(row.original.planVolume);
		}
	});

	if (isEditing && projectStatus === ProjectStatus.Draft) {
		return (
			<NumberInput
				controlRef={inputRef}
				autoFocus
				value={volumeValue ? volumeValue.toString() : undefined}
				onUpdate={(e) => {
					setVolumeValue(Number(e));
				}}
			/>
		);
	}

	return (
		// biome-ignore lint/a11y/useKeyWithClickEvents: <explanation>
		<span
			onClick={() => {
				setIsEditing(true);
				// setVolumeValue(Number(row.original.planVolume));
			}}
			className={cn({
				'cursor-pointer': projectStatus === ProjectStatus.Draft,
			})}
		>
			{volumeValue} {row.original.unitMeasure.alias}
		</span>
	);
}
function ActualVolumeCell({ row, projectStatus }: Props) {
	const [isEditing, setIsEditing] = useState(false);
	const [volumeValue, setVolumeValue] = useState<number | null>(
		row.original.actualVolume,
	);

	const { mutateAsync: updateVolume } = useUpdateProjectWork();

	const inputRef = useClickOutside(() => {
		setIsEditing(false);
		if (volumeValue) {
			updateVolume({ id: row.original.id, data: { volume: volumeValue } });
		} else {
			setVolumeValue(row.original.actualVolume);
		}
	});

	if (isEditing && projectStatus !== ProjectStatus.Draft) {
		return (
			<NumberInput
				controlRef={inputRef}
				autoFocus
				value={volumeValue ? volumeValue.toString() : undefined}
				onUpdate={(e) => {
					setVolumeValue(Number(e));
				}}
			/>
		);
	}

	return (
		// biome-ignore lint/a11y/useKeyWithClickEvents: <explanation>
		<span
			onClick={() => {
				setIsEditing(true);
				// setVolumeValue(Number(row.original.actualVolume));
			}}
			className={cn({
				'cursor-pointer': projectStatus !== ProjectStatus.Draft,
			})}
		>
			{volumeValue} {row.original.unitMeasure.alias}
		</span>
	);
}

function PlanUnitPriceCell({ row, projectStatus }: Props) {
	const [isEditing, setIsEditing] = useState(false);
	const [unitPriceValue, setUnitPriceValue] = useState<number>(
		row.original.planUnitPrice,
	);

	const { mutateAsync: updatePrice } = useUpdateProjectWork();

	const inputRef = useClickOutside(() => {
		setIsEditing(false);
		if (unitPriceValue) {
			updatePrice({ id: row.original.id, data: { unitPrice: unitPriceValue } });
		} else {
			setUnitPriceValue(row.original.planUnitPrice);
		}
	});

	if (isEditing && projectStatus === ProjectStatus.Draft) {
		return (
			<NumberInput
				controlRef={inputRef}
				autoFocus
				value={unitPriceValue ? unitPriceValue.toString() : undefined}
				onUpdate={(e) => {
					setUnitPriceValue(Number(e));
				}}
			/>
		);
	}

	return (
		// biome-ignore lint/a11y/useKeyWithClickEvents: <explanation>
		<span
			onClick={() => {
				setIsEditing(true);
				// setVolumeValue(Number(row.original.planUnitPrice));
			}}
			className={cn({
				'cursor-pointer': projectStatus === ProjectStatus.Draft,
			})}
		>
			{formatPrice(unitPriceValue)}
		</span>
	);
}
function ActualUnitPriceCell({ row, projectStatus }: Props) {
	const [isEditing, setIsEditing] = useState(false);
	const [unitPriceValue, setUnitPriceValue] = useState<number>(
		row.original.actualUnitPrice,
	);

	const { mutateAsync: updatePrice } = useUpdateProjectWork();

	const inputRef = useClickOutside(() => {
		setIsEditing(false);
		if (unitPriceValue) {
			updatePrice({ id: row.original.id, data: { unitPrice: unitPriceValue } });
		} else {
			setUnitPriceValue(row.original.actualUnitPrice);
		}
	});

	if (isEditing && projectStatus !== ProjectStatus.Draft) {
		return (
			<NumberInput
				controlRef={inputRef}
				autoFocus
				value={unitPriceValue ? unitPriceValue.toString() : undefined}
				onUpdate={(e) => {
					setUnitPriceValue(Number(e));
				}}
			/>
		);
	}

	return (
		// biome-ignore lint/a11y/useKeyWithClickEvents: <explanation>
		<span
			onClick={() => {
				setIsEditing(true);
				// setVolumeValue(Number(row.original.actualUnitPrice));
			}}
			className={cn({
				'cursor-pointer': projectStatus !== ProjectStatus.Draft,
			})}
		>
			{formatPrice(unitPriceValue)}
		</span>
	);
}
function ActualPriceCell({ row, projectStatus }: Props) {
	const [isEditing, setIsEditing] = useState(false);
	const [priceValue, setPriceValue] = useState<number>(
		row.original.actualPrice,
	);

	const { mutateAsync: updatePrice } = useUpdateProjectWork();

	const inputRef = useClickOutside(() => {
		setIsEditing(false);
		if (priceValue) {
			updatePrice({ id: row.original.id, data: { actualPrice: priceValue } });
		} else {
			setPriceValue(row.original.actualPrice);
		}
	});

	if (isEditing && projectStatus !== ProjectStatus.Draft) {
		return (
			<NumberInput
				controlRef={inputRef}
				autoFocus
				value={priceValue ? priceValue.toString() : undefined}
				onUpdate={(e) => {
					setPriceValue(Number(e));
				}}
			/>
		);
	}

	return (
		// biome-ignore lint/a11y/useKeyWithClickEvents: <explanation>
		<span
			onClick={() => {
				setIsEditing(true);
				// setVolumeValue(Number(row.original.actualPrice));
			}}
			className={cn({
				'cursor-pointer': projectStatus !== ProjectStatus.Draft,
			})}
		>
			{formatPrice(priceValue)}
		</span>
	);
}
function CommentCell({ row }: CellContext<Item, unknown>) {
	const [isEditing, setIsEditing] = useState(false);
	const [commentValue, setCommentValue] = useState<string>(
		row.original.comment || '',
	);

	const { mutateAsync: updateComment } = useUpdateProjectWork();

	const inputRef = useClickOutside(() => {
		setIsEditing(false);
		updateComment({ id: row.original.id, data: { comment: commentValue } });
	});

	if (isEditing) {
		return (
			<TextInput
				controlRef={inputRef}
				autoFocus
				value={commentValue || ''}
				onUpdate={(e) => {
					setCommentValue(e);
				}}
			/>
		);
	}
	if (!row.original.comment) {
		return (
			// biome-ignore lint/a11y/useKeyWithClickEvents: <explanation>
			<span
				onClick={() => {
					setIsEditing(true);
				}}
				className="cursor-pointer"
			>
				<Text color="secondary">Добавьте примечание</Text>
			</span>
		);
	}
	return (
		// biome-ignore lint/a11y/useKeyWithClickEvents: <explanation>
		<span
			onClick={() => {
				setIsEditing(true);
				// setVolumeValue(Number(row.original.comment));
			}}
			className="cursor-pointer"
		>
			{commentValue}
		</span>
	);
}
