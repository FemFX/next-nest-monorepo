'use client';

import { UserLink } from '@/components/ui/user-link';
import {
	DatePickerEditableField,
	EditableDefinitionList,
	RangeDatePickerEditableField,
	TextInputEditableField,
} from '@manage-easy/editable-fields';
import {
	useGetProjectReport,
	useUpdateProjectReport,
} from '@manage-easy/sdk/hooks/projectReports';
import { ProjectReportEntity } from '@manage-easy/sdk/types';
import { SingleWidget } from '@manage-easy/ui';
import { formatDateDefault } from '@manage-easy/utils';
import { useCallback } from 'react';
import { useState } from 'react';
import { ProjectReportDescriptionsWidget } from './components/description';

type FormState = ProjectReportEntity;

export const ProjectConstructionReportPageInner = ({ id }: { id: number }) => {
	const [tab, setTab] = useState<'main' | 'comments' | 'tasks'>('main');
	const { data: report } = useGetProjectReport(id);
	const { mutateAsync: updateProjectReport, isPending } =
		useUpdateProjectReport();

	const onSave = useCallback(
		async (values: Partial<FormState>) => {
			await updateProjectReport({ id, data: values });
		},
		[id, updateProjectReport],
	);

	if (!report) {
		return null;
	}

	return (
		<div className="flex flex-col gap-5">
			<SingleWidget className="pb-[16px]" title="Основные">
				{/* <Tabs
			className='px-[20px]'
						activeTab={tab}
						onSelectTab={(e) => setTab(e as 'main' | 'comments'|'tasks')}
						items={[
							{ id: 'main', title: 'Основное' },
						 { id: 'files', title: 'Файлы' },
							{ id: 'payments', title: 'Платежи' },
						]}
					/> */}
				<EditableDefinitionList
					className="size-full px-[24px] pt-[16px]"
					responsive
					nameMaxWidth={225}
					entity={report}
					onSave={onSave}
					isLoading={isPending}
					items={[
						{
							name: 'Название',
							content: report.title,
							form: (
								<TextInputEditableField<FormState>
									path="title"
									placeholder="Введите название"
								/>
							),
							paths: ['title'],
						},

						// {
						// 	name: 'Описание',
						// 	content: report.description,
						// 	form: (
						// 		<TextAreaEditableField<FormState>
						// 			path="description"
						// 			placeholder="Введите описание"
						// 		/>
						// 	),
						// 	paths: ['description'],
						// },
						{
							name: report.to && report.to !== report.from ? 'Период' : 'Дата',
							content: `${formatDateDefault(report.from)} ${report.to && report.to !== report.from ? `- ${formatDateDefault(report.to)}` : ''}`,
							form: (
								<div className="flex">
									<RangeDatePickerEditableField<FormState>
										pathFrom="from"
										pathTo="to"
									/>
								</div>
							),
							paths: ['from', 'to'],
						},
						// {
						// 	name: 'Дата выезда(Конец)',
						// 	content: report.to ? formatDateDefault(report.to) : undefined,
						// 	form: <DatePickerEditableField<FormState> path="to" />,
						// 	paths: ['to'],
						// },
						{
							name: 'Работа',
							content: report.projectWorkTitle,

							hidden: !!report.projectStageId,
						},
						{
							name: 'Этап',
							content: report.projectStageTitle,
							hidden: !!report.projectWorkId,
						},
						{
							name: 'Создатель',
							content: report.owner ? (
								<UserLink user={report.owner} />
							) : undefined,
						},
						{ name: 'ID', content: report.id },
						{ name: 'Создан', content: formatDateDefault(report.createdAt) },
						{
							name: 'Обновлен',
							content: report.updatedAt
								? formatDateDefault(report.updatedAt)
								: undefined,
						},
					]}
				/>
			</SingleWidget>

			<ProjectReportDescriptionsWidget
				reportId={report.id}
				description={report.description ?? ''}
			/>
		</div>
	);
};
function MainInfoTab({ id }: { id: number }) {
	const { data: report } = useGetProjectReport(id);
	const { mutateAsync: updateProjectReport, isPending } =
		useUpdateProjectReport();

	const onSave = useCallback(
		async (values: Partial<FormState>) => {
			await updateProjectReport({ id, data: values });
		},
		[id, updateProjectReport],
	);

	if (!report) {
		return null;
	}

	return (
		<div className="flex flex-col gap-5">
			<SingleWidget className="pb-[16px]" title="Основные">
				<EditableDefinitionList
					className="size-full mt-[16px] px-[24px]"
					entity={report}
					onSave={onSave}
					isLoading={isPending}
					items={[
						{
							name: 'Название',
							content: report.title,
							form: (
								<TextInputEditableField<FormState>
									path="title"
									placeholder="Введите название"
								/>
							),
							paths: ['title'],
						},

						// {
						// 	name: 'Описание',
						// 	content: report.description,
						// 	form: (
						// 		<TextAreaEditableField<FormState>
						// 			path="description"
						// 			placeholder="Введите описание"
						// 		/>
						// 	),
						// 	paths: ['description'],
						// },
						{
							name: 'Дата выезда(Начало)',
							content: formatDateDefault(report.from),
							form: <DatePickerEditableField<FormState> path="from" />,
							paths: ['from'],
						},
						{
							name: 'Дата выезда(Конец)',
							content: report.to ? formatDateDefault(report.to) : undefined,
							form: <DatePickerEditableField<FormState> path="to" />,
							paths: ['to'],
						},
						{
							name: 'Работа',
							content: report.projectWorkTitle,

							hidden: !!report.projectStageId,
						},
						{
							name: 'Этап',
							content: report.projectStageTitle,
							hidden: !!report.projectWorkId,
						},
						{
							name: 'Создатель',
							content: report.owner ? (
								<UserLink user={report.owner} />
							) : undefined,
						},
						{ name: 'ID', content: report.id },
						{ name: 'Создан', content: formatDateDefault(report.createdAt) },
						{
							name: 'Обновлен',
							content: report.updatedAt
								? formatDateDefault(report.updatedAt)
								: undefined,
						},
					]}
				/>
			</SingleWidget>

			<ProjectReportDescriptionsWidget
				reportId={report.id}
				description={report.description ?? ''}
			/>
		</div>
	);
}
