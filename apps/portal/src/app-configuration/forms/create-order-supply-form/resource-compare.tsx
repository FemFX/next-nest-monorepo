import { useCreateSupplyOrderStore } from '@/app-configuration/forms/create-order-supply-form/store';
import { Table, useTable } from '@gravity-ui/table';
import { ColumnDef } from '@gravity-ui/table/tanstack';
import { Text } from '@gravity-ui/uikit';
import { TextInput as BaseTextInput } from '@gravity-ui/uikit';
import { NumberInput } from '@manage-easy/ui';
import { formatPrice } from '@manage-easy/utils';
import { useClickOutside } from '@mantine/hooks';
import { CellContext } from '@tanstack/table-core';
import { useEffect, useMemo, useState } from 'react';

export function CompareListView() {
	const selectedResources = useCreateSupplyOrderStore(
		(state) => state.selectedResources,
	);

	///

	const data = useMemo(() => {
		return selectedResources.map((resource) => {
			return {
				id: resource.id,
				title: resource.title,
				volume: resource.actualVolume,
				comment: resource.comment,
				unitMeasure: resource.unitMeasure?.alias,
				unitPrice: resource.actualUnitPrice,
			} as {
				id: number;
				title: string;
				volume: number;
				comment: string;
				unitPrice: number;
				unitMeasure?: string;
				supplierMinPrice: number;
				[key: `supplier-${number}`]: number | undefined;
			};
		});
	}, [selectedResources]);

	const columns = useMemo(
		() =>
			[
				{ accessorKey: 'title', header: 'Ресурс', size: 400 },
				{
					id: 'volume',
					header: 'Объем',
					cell: VolumeCell,
					size: 120,
				},
				{
					accessorKey: 'unitPrice',
					header: 'Цена, ед',
					size: 120,
					cell: UnitPriceCell,
				},
				{
					accessorKey: 'amount',
					header: 'Сумма',
					size: 120,
					cell: ({ row }) =>
						formatPrice(row.original.unitPrice * row.original.volume),
					footer: () =>
						formatPrice(data.reduce((a, b) => a + b.unitPrice * b.volume, 0)),
				},
				{
					id: 'comment',
					header: 'Примечание',
					cell: CommentCell,
				},
				// ...suppliers.map(
				// 	(supplier) =>
				// 		({
				// 			accessorKey: `supplier-${supplier.id}`,
				// 			header: supplier.title,
				// 			size: 120,
				// 			cell: (data) => {
				// 				const value = data.getValue<number | undefined>();
				// 				if (!value) {
				// 					return EmptyColumnSymbol;
				// 				}
				// 				return (
				// 					<span
				// 						className={cn('font-bold', {
				// 							'text-green-600':
				// 								value <= data.row.original.supplierMinPrice,
				// 							'text-red-600':
				// 								value > data.row.original.supplierMinPrice,
				// 						})}
				// 					>
				// 						{formatPrice(value)}
				// 					</span>
				// 				);
				// 			},
				// 			footer: () => {
				// 				const suppliersTotal = suppliers.reduce(
				// 					(acc, supplier) => {
				// 						const total = selectedResources.reduce((sum, resource) => {
				// 							return (
				// 								sum +
				// 								(resource.suppliers.find((s) => s.id === supplier.id)
				// 									?.unitPrice || resource.unitPrice)
				// 							);
				// 						}, 0);
				// 						acc.by[supplier.id] = total;
				// 						acc.min = Math.min(acc.min, total);
				// 						return acc;
				// 					},
				// 					{
				// 						by: {} as Record<number, number>,
				// 						min: Number.MAX_SAFE_INTEGER,
				// 					},
				// 				);
				// 				const value = suppliersTotal.by[supplier.id];

				// 				return (
				// 					<span
				// 						className={cn('font-bold', {
				// 							'text-green-600': value <= suppliersTotal.min,
				// 							'text-red-600': value > suppliersTotal.min,
				// 						})}
				// 					>
				// 						{formatPrice(value)}
				// 					</span>
				// 				);
				// 			},
				// 		}) as ColumnDef<(typeof data)[number]>,
				// ),
			] as ColumnDef<(typeof data)[number]>[],
		[data],
	);

	const table = useTable({
		columns,
		data,
		getRowId: (row) => row.id.toString(),
	});

	return (
		<div className="pt-[12px]">
			<div className="max-h-[600px] overflow-auto mb-[12px]">
				<Table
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
}

function VolumeCell({
	row,
}: CellContext<
	{
		id: number;
		title: string;
		volume: number;
		comment: string;
		unitPrice: number;
		unitMeasure?: string;
		supplierMinPrice: number;
		[p: `supplier-${number}`]: number | undefined;
	},
	'volume'
>) {
	const [isEditing, setIsEditing] = useState(false);
	const [volumeValue, setVolumeValue] = useState<number | null>(null);

	const updateVolume = useCreateSupplyOrderStore(
		(state) => state.updateQuantity,
	);

	const inputRef = useClickOutside(() => {
		setIsEditing(false);
		if (volumeValue) {
			updateVolume(row.original.id, volumeValue);
		}
	});

	const realVolume = row.original.volume;

	if (isEditing) {
		return (
			<NumberInput
				controlRef={inputRef}
				autoFocus
				defaultValue={volumeValue ?? realVolume}
				min={0}
				onUpdate={(e) =>
					setVolumeValue(Math.min(Number(e), Number(realVolume)))
				}
			/>
		);
	}

	return (
		// biome-ignore lint/a11y/useKeyWithClickEvents: <explanation>
		<span
			onClick={() => {
				setIsEditing(true);
				setVolumeValue(Number(row.original.volume));
			}}
			className="cursor-pointer"
		>
			{row.original.volume} {row.original.unitMeasure}
		</span>
	);
}
function UnitPriceCell({
	row,
}: CellContext<
	{
		id: number;
		title: string;
		volume: number;
		comment: string;
		unitPrice: number;
		supplierMinPrice: number;
		[p: `supplier-${number}`]: number | undefined;
	},
	'unitPrice'
>) {
	const [isEditing, setIsEditing] = useState(false);
	const [unitPriceValue, setUnitPriceValue] = useState<number | null>(null);

	const updateUnitPrice = useCreateSupplyOrderStore(
		(state) => state.updateUnitPrice,
	);

	const inputRef = useClickOutside(() => {
		setIsEditing(false);
		if (unitPriceValue) {
			updateUnitPrice(row.original.id, unitPriceValue);
		}
	});

	const realUnitPrice = row.original.unitPrice;

	if (isEditing) {
		return (
			<NumberInput
				autoFocus
				controlRef={inputRef}
				min={0}
				max={row.original.volume}
				defaultValue={unitPriceValue ?? realUnitPrice}
				onUpdate={(e) => setUnitPriceValue(Number(e))}
				priceFormat
			/>
		);
	}

	return (
		// biome-ignore lint/a11y/useKeyWithClickEvents: <explanation>
		<span
			onClick={() => {
				setIsEditing(true);
				setUnitPriceValue(row.original.unitPrice);
			}}
			className="cursor-pointer"
		>
			{formatPrice(row.original.unitPrice)}
		</span>
	);
}

function CommentCell({
	row,
}: CellContext<
	{
		id: number;
		title: string;
		volume: string;
		comment: string;
		unitPrice: number;
		supplierMinPrice: number;
		[p: `supplier-${number}`]: number | undefined;
	},
	'comment'
>) {
	const [isEditing, setIsEditing] = useState(false);
	const [commentValue, setCommentValue] = useState<string>(
		row.original.comment ?? '',
	);

	const updateComment = useCreateSupplyOrderStore(
		(state) => state.updateComment,
	);

	useEffect(() => {
		setCommentValue(row.original.comment ?? '');
	}, [row.original.comment]);

	const inputRef = useClickOutside(() => {
		setIsEditing(false);
		if (commentValue.trim() !== row.original.comment) {
			updateComment(row.original.id, commentValue);
		}
	});

	if (isEditing) {
		return (
			<BaseTextInput
				autoFocus
				ref={inputRef}
				value={commentValue}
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
			}}
			className="cursor-pointer"
		>
			{row.original.comment}
		</span>
	);
}
