import { ArchitecturalProjectSelect } from '@/app-configuration/form-controls-hooked/architectural-project';
import { ProjectSelect } from '@/app-configuration/form-controls-hooked/project';
import { ProjectAgreementSelect } from '@/app-configuration/form-controls-hooked/project-agreements';
import { SupplyOrderSelect } from '@/app-configuration/form-controls-hooked/supply-order';
import { TransactionCategorySelect } from '@/app-configuration/form-controls-hooked/transaction-category';
import { WorkActSelect } from '@/app-configuration/form-controls-hooked/work-act';
import { Table, useTable } from '@gravity-ui/table';
import { ColumnDef } from '@gravity-ui/table/tanstack';
import { Select as BaseSelect, Text } from '@gravity-ui/uikit';
import {
	FieldArrayWithId,
	UseFormReturn,
	useFieldArray,
} from '@manage-easy/hook-forms';
import { CreateTransactionDto, TransactionType } from '@manage-easy/sdk/types';
import { formatPrice } from '@manage-easy/utils';
import { Row } from '@tanstack/table-core';
import { JSX, useMemo, useState } from 'react';

type FormType = UseFormReturn<CreateTransactionDto>;

const groupOptions = [
	{ value: 'project', content: 'Проект' },
	{ value: 'architecturalProject', content: 'Арх. проект' },
];

const relationOptions = [
	{ value: 'projectContract', content: 'Договор подряда' },
	{ value: 'projectAgreement', content: 'Доп. соглашение' },
	{ value: 'supplyOrder', content: 'Заказ' },
	{ value: 'workAct', content: 'Акт работ' },
	{
		value: 'architecturalProjectContract',
		content: 'Договор на проектирование',
	},
];

export function CashFlowTableView({
	type,
	form,
}: {
	type: TransactionType;
	form: FormType;
}) {
	const { fields } = useFieldArray({
		control: form.control,
		name: 'cashFlows',
	});
	const data =
		fields.length === 1 &&
		(fields[0].articleId as unknown as string) === 'Нераспределенные'
			? []
			: fields;

	const columns = useMemo(
		() =>
			[
				{
					id: 'category',
					header: 'Категория',
					size: 280,
					cell: ({ row }) => (
						<TransactionCategorySelect
							type={type}
							name={`cashFlows.${row.index}.articleId`}
						/>
					),
				},

				{
					id: 'amount',
					header: 'Сумма',
					cell: ({ row }) => (
						<div className="flex items-center gap-3">
							{formatPrice(row.original.amount ?? 0)}
						</div>
					),
					size: 80,
				},
				{
					id: 'group',
					header: 'Группа',
					cell: ({ row }) => GroupTypeCell({ row, form }),
					size: 300,
				},
				{
					id: 'relation',
					header: 'Связь',
					cell: ({ row }) => RelationCell({ row, form }),
					size: 300,
				},
			] as ColumnDef<(typeof data)[number]>[],
		[form, type],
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
					cellClassName="content-center! align-middle!"
				/>
			</div>
			<Text>
				<span className="text-red-500">*</span> Нажмите на ячейки, чтобы
				редактировать
			</Text>
		</div>
	);
}

function GroupTypeCell({
	row,
	form,
}: {
	row: Row<FieldArrayWithId<CreateTransactionDto, 'cashFlows', 'id'>>;
	form: FormType;
}) {
	const [type, setType] = useState<'project' | 'architecturalProject' | null>(
		null,
	);

	const selectComponents: Record<string, JSX.Element> = {
		project: (
			<ProjectSelect
				pin="brick-round"
				name={`cashFlows.${row.index}.projectId`}
			/>
		),
		architecturalProject: (
			<ArchitecturalProjectSelect
				pin="brick-round"
				name={`cashFlows.${row.index}.architecturalProjectId`}
			/>
		),
	};

	return (
		<div className="flex">
			<BaseSelect
				placeholder="Выберите тип группы"
				size="l"
				hasClear
				className="basis-1/2"
				multiple={false}
				onUpdate={(e) => {
					form.setValue(`cashFlows.${row.index}.projectId`, undefined);
					form.setValue(
						`cashFlows.${row.index}.architecturalProjectId`,
						undefined,
					);
					setType(e[0] as 'project' | 'architecturalProject');
				}}
				options={groupOptions}
				pin="round-brick"
			/>
			<div className="basis-1/2">
				{type ? (
					selectComponents[type]
				) : (
					<BaseSelect width="max" size="l" pin="brick-round" />
				)}
			</div>
		</div>
	);
}
const relationComponents: Record<
	RelationType,
	(props: { name: string; projectId?: number }) => JSX.Element
> = {
	projectContract: ({ name }) => (
		<ProjectSelect
			pin="brick-round"
			hasClear
			placeholder="Договор подряда"
			name={name}
		/>
	),
	projectAgreement: ({ name }) => (
		<ProjectAgreementSelect pin="brick-round" hasClear name={name} />
	),
	supplyOrder: ({ name, projectId }) => (
		<SupplyOrderSelect
			pin="brick-round"
			projectId={projectId as number}
			hasClear
			name={name}
		/>
	),
	workAct: ({ name, projectId }) => (
		<WorkActSelect
			pin="brick-round"
			projectId={projectId as number}
			hasClear
			name={name}
		/>
	),
	architecturalProjectContract: ({ name }) => (
		<ArchitecturalProjectSelect
			pin="brick-round"
			hasClear
			placeholder="Договор на проектирование"
			name={name}
		/>
	),
};

type RelationType =
	| 'projectContract'
	| 'architecturalProjectContract'
	| 'workAct'
	| 'supplyOrder'
	| 'projectAgreement';

function RelationCell({
	row,
	form,
}: {
	row: Row<FieldArrayWithId<CreateTransactionDto, 'cashFlows', 'id'>>;
	form: FormType;
}) {
	const [type, setType] = useState<RelationType | null>(null);
	const projectId = form.watch(`cashFlows.${row.index}.projectId`);
	const architecturalProjectId = form.watch(
		`cashFlows.${row.index}.architecturalProjectId`,
	);

	return (
		<div className="flex">
			<BaseSelect
				placeholder="Выберите тип связи"
				size="l"
				hasClear
				className="basis-1/2"
				multiple={false}
				onUpdate={(e) => {
					setType(e[0] as RelationType);
				}}
				options={[
					{
						value: 'projectContract',
						content: 'Договор подряда',
						disabled: !projectId,
					},
					{
						value: 'projectAgreement',
						content: 'Доп. соглашение',
						disabled: !projectId,
					},
					{ value: 'supplyOrder', content: 'Заказ', disabled: !projectId },
					{ value: 'workAct', content: 'Акт работ', disabled: !projectId },
					{
						value: 'architecturalProjectContract',
						content: 'Договор на проектирование',
						disabled: !architecturalProjectId,
					},
				]}
				pin="round-brick"
			/>
			<div className="basis-1/2">
				{type ? (
					relationComponents[type]({
						name: `cashFlows.${row.index}.${type}Id`,
						projectId: projectId ?? undefined,
					})
				) : (
					<BaseSelect width="max" size="l" pin="brick-round" />
				)}
			</div>
		</div>
	);
}
