import { Table, useTable } from '@gravity-ui/table';
import { ColumnDef } from '@gravity-ui/table/tanstack';
import { Text } from '@gravity-ui/uikit';
import { TextInput as BaseTextInput } from '@gravity-ui/uikit';
import { formatPrice } from '@manage-easy/utils';
import { useClickOutside } from '@mantine/hooks';
import { CellContext } from '@tanstack/table-core';
import { useEffect, useMemo, useState } from 'react';
import { useCreateWorkActStore } from './store';

export function WorkTableView() {
	const selectedWorks = useCreateWorkActStore((state) => state.selectedWorks);

	///

	const data = useMemo(() => {
		return selectedWorks.map((work) => {
			return {
				id: work.id,
				title: work.title,
				quantity: `${work.actualVolume} ${work.unitMeasure?.alias}`,
				comment: work.comment,
				unitPrice: work.actualUnitPrice,
				amount: work.actualAmount,
			} as {
				id: number;
				title: string;
				quantity: string;
				comment: string;
				unitPrice: number;
				amount: number;
			};
		});
	}, [selectedWorks]);

	const columns = useMemo(
		() =>
			[
				{ accessorKey: 'title', header: 'Ресурс', size: 400 },
				{
					id: 'amount',
					header: 'Сумма',
					cell: AmountCell,
					size: 120,
				},
				// {
				// 	id: 'quantity',
				// 	header: 'Объем',
				// 	cell: QuantityCell,
				// 	size: 120,
				// },
				// {
				// 	accessorKey: 'unitPrice',
				// 	header: 'Цена, ед',
				// 	size: 120,
				// 	cell: UnitPriceCell,
				// 	footer: () => formatPrice(data.reduce((a, b) => a + b.unitPrice, 0)),
				// },
				{
					id: 'comment',
					header: 'Примечание',
					cell: CommentCell,
				},
			] as ColumnDef<(typeof data)[number]>[],
		[],
	);

	const table = useTable({
		columns,
		data,
		getRowId: (row) => row.id.toString(),
	});

	return (
		<div className="pt-[12px]">
			<div className="max-h-[600px] overflow-auto">
				<Table
					table={table}
					className="compare-resources-table w-full"
					withFooter
					stickyFooter
					stickyHeader
				/>
			</div>
			<Text>
				<span className="text-red-500">*</span> Нажмите на ячейки суммы или
				примечания, чтобы редактировать
			</Text>
		</div>
	);
}

function AmountCell({
	row,
}: CellContext<
	{
		id: number;
		title: string;
		quantity: string;
		comment: string;
		unitPrice: number;
		amount: number;
	},
	'amount'
>) {
	const [isEditing, setIsEditing] = useState(false);
	const [amountValue, setAmountValue] = useState<number | null>(null);

	const updateAmount = useCreateWorkActStore((state) => state.updateAmount);

	const inputRef = useClickOutside(() => {
		setIsEditing(false);
		if (amountValue) {
			updateAmount(row.original.id, amountValue);
		}
	});

	const realQuantity = row.original.amount;

	if (isEditing) {
		return (
			<BaseTextInput
				autoFocus
				ref={inputRef}
				defaultValue={amountValue?.toString() ?? realQuantity.toString()}
				onUpdate={(e) => setAmountValue(Number(e))}
			/>
		);
	}

	return (
		// biome-ignore lint/a11y/useKeyWithClickEvents: <explanation>
		<span
			onClick={() => {
				setIsEditing(true);
				setAmountValue(row.original.amount);
			}}
			className="cursor-pointer"
		>
			{formatPrice(row.original.amount)}
		</span>
	);
}
function QuantityCell({
	row,
}: CellContext<
	{
		id: number;
		title: string;
		quantity: string;
		comment: string;
		unitPrice: number;
	},
	'quantity'
>) {
	const [isEditing, setIsEditing] = useState(false);
	const [quantityValue, setQuantityValue] = useState<number | null>(null);

	const updateQuantity = useCreateWorkActStore((state) => state.updateQuantity);

	const inputRef = useClickOutside(() => {
		setIsEditing(false);
		if (quantityValue) {
			updateQuantity(row.original.id, quantityValue);
		}
	});

	const realQuantity = row.original.quantity.split(' ')[0];

	if (isEditing) {
		return (
			<BaseTextInput
				autoFocus
				ref={inputRef}
				value={quantityValue?.toString() ?? realQuantity}
				onUpdate={(e) =>
					setQuantityValue(Math.min(Number(e), Number(realQuantity)))
				}
			/>
		);
	}

	return (
		// biome-ignore lint/a11y/useKeyWithClickEvents: <explanation>
		<span
			onClick={() => {
				setIsEditing(true);
				setQuantityValue(Number(row.original.quantity.split(' ')[0]));
			}}
			className="cursor-pointer"
		>
			{row.original.quantity}
		</span>
	);
}
function UnitPriceCell({
	row,
}: CellContext<
	{
		id: number;
		title: string;
		quantity: string;
		comment: string;
		unitPrice: number;
	},
	'unitPrice'
>) {
	const [isEditing, setIsEditing] = useState(false);
	const [unitPriceValue, setUnitPriceValue] = useState<number | null>(null);

	const updateUnitPrice = useCreateWorkActStore(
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
			<BaseTextInput
				autoFocus
				ref={inputRef}
				value={unitPriceValue?.toString() ?? realUnitPrice.toString()}
				onUpdate={(e) => setUnitPriceValue(Number(e))}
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
			{row.original.unitPrice}
		</span>
	);
}
function CommentCell({
	row,
}: CellContext<
	{
		id: number;
		title: string;
		quantity: string;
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

	const updateComment = useCreateWorkActStore((state) => state.updateComment);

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

	return (
		// biome-ignore lint/a11y/useKeyWithClickEvents: <explanation>
		<span
			onClick={() => {
				setIsEditing(true);
			}}
			className="cursor-pointer"
		>
			{row.original.comment || 'Добавьте примечание'}
		</span>
	);
}
