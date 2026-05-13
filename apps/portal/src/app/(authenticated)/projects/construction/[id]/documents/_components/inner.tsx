'use client';

import { useAbility } from '@/lib/casl/components/ability.provider';
import {
	DatePickerEditableField,
	EditableDefinitionList,
	NumberInputEditableField,
	SwitchEditableField,
	TextInputEditableField,
} from '@manage-easy/editable-fields';
import {
	useGetProject,
	useUpdateProject,
} from '@manage-easy/sdk/hooks/projects';

import { useCallback, useState } from 'react';

import { CreateProjectAgreementButton } from '@/app-configuration/create-buttons/create-project-additional-agreement-button';
import { GenerateDocumentButton } from '@/app/(authenticated)/projects/construction/[id]/documents/_components/generate-document-button';
import { useUser } from '@/components/providers/session.provider';
import { dynamicComponent } from '@/utils/dynamic-component';
import { getStorageObjectViewUrl } from '@/utils/get-storage-object-view-url';
import { saveFile } from '@/utils/save-file';
import NiceModal from '@ebay/nice-modal-react';
import { ClockArrowRotateLeft } from '@gravity-ui/icons';
import {
	Button,
	Card,
	DefinitionList,
	Divider,
	Icon,
	Link,
	Text,
	Tooltip,
} from '@gravity-ui/uikit';
import { Tabs } from '@gravity-ui/uikit/legacy';
import { EmptyColumnSymbol } from '@manage-easy/data-table';
import { declineWord } from '@manage-easy/decline-word';
import { FileEntity, ProjectEntity } from '@manage-easy/sdk/types';
import { ScrollArea } from '@manage-easy/ui';
import { formatDateDefault, formatPrice } from '@manage-easy/utils';
import { ProjectSupplementaryAgreementProperty } from '../../(dashboard)/_components/about-project/properties/supplementary-agreements';
import { UploadDocumentScanButton } from './upload-document-scan-button';

const FileVersionsModal = dynamicComponent(
	() =>
		import('@/app-configuration/modals/file-versions').then(
			(e) => e.FileVersionsModal,
		),
	{ ssr: false },
);

type FormState = NonNullable<Omit<ProjectEntity, 'contacts'>>;

export const ProjectContractInnerPage = ({
	projectId,
}: { projectId: number }) => {
	const [tab, setTab] = useState<'main' | 'payments' | 'files'>('main');
	const { data } = useGetProject(projectId, {
		query: {
			select: (project) => ({
				contractNumber: project.contractNumber,
				isContractSigned: project.isContractSigned,
			}),
		},
	});
	return (
		<div className="flex w-full flex-col gap-[16px]">
			<Card view="raised" className="py-[16px]">
				<div className="flex justify-between px-[20px]">
					<div className="py-[5px]">
						<Text variant="subheader-3">
							Договор подряда
							{data?.contractNumber ? ` №${data?.contractNumber}` : ''}
						</Text>
					</div>
					{/* {tab === 'payments' && (
						<div className="flex items-center gap-[16px]">
							<CreatePlanPaymentButton
								projectId={projectId}
								projectContractId={projectId}
								size="m"
								type={PlanPaymentType.Income}
							/>
						</div>
					)} */}
				</div>

				<div className="px-5">
					<Tabs
						activeTab={tab}
						onSelectTab={(e) => setTab(e as 'payments' | 'main' | 'files')}
						items={[
							{ id: 'main', title: 'Основное' },
							...(!data?.isContractSigned
								? [{ id: 'files', title: 'Файлы' }]
								: []),
							// { id: 'payments', title: 'Платежи' },
						]}
					/>
				</div>
			</Card>
			<Card view="raised">
				{tab === 'main' && <MainInfoTab projectId={projectId} />}
				{tab === 'files' && <FilesTab projectId={projectId} />}
				{/*{tab === 'payments' && (*/}
				{/*	<PlanPaymentsTable*/}
				{/*		entityId={projectId}*/}
				{/*		entityType={PlanPaymentableEntity.Project}*/}
				{/*	/>*/}
				{/*)}*/}
				{/* {tab === 'payments' && <PaymentsTab projectId={projectId} />} */}
			</Card>
		</div>
	);
};

function MainInfoTab({ projectId }: { projectId: number }) {
	const { data: project } = useGetProject(projectId);
	const user = useUser();

	const { mutateAsync: updateProject, isPending } = useUpdateProject();

	const onSave = useCallback(
		async (values: Partial<FormState>) => {
			await updateProject({
				id: projectId,
				data: {
					...values,
					clientId: values.client?.id ?? undefined,
				},
			});
		},
		[projectId, updateProject],
	);
	const ability = useAbility();

	return (
		<ScrollArea className="size-full">
			{project && (
				<EditableDefinitionList
					className="px-5 py-4"
					entity={project}
					onSave={onSave}
					isLoading={isPending}
					nameMaxWidth={225}
					items={[
						{
							name: 'Дата подписания',
							content: project.contractSignedDate
								? formatDateDefault(project.contractSignedDate)
								: undefined,
							form:
								ability.can('update', 'Project', 'contractSignedDate') &&
								!project.isContractSigned ? (
									<DatePickerEditableField<FormState>
										name="contractSignedDate"
										path="contractSignedDate"
									/>
								) : undefined,
							paths: ['contractSignedDate'],
						},
						{
							name: 'Сумма',
							content: project.contractAmount
								? formatPrice(project.contractAmount)
								: undefined,
							form:
								ability.can('update', 'Project', 'contractAmount') &&
								!project.isContractSigned ? (
									<NumberInputEditableField<FormState>
										name="contractAmount"
										path="contractAmount"
										priceFormat
									/>
								) : undefined,
							paths: ['contractAmount'],
						},
						{
							name: 'Номер',
							content: project.contractNumber ?? undefined,
							form:
								ability.can('update', 'Project', 'contractNumber') &&
								!project.isContractSigned ? (
									<TextInputEditableField<FormState>
										name="contractNumber"
										placeholder="Номер договора"
										path="contractNumber"
									/>
								) : undefined,
							paths: ['contractNumber'],
						},
						{
							name: 'Длительность (дни)',
							content: `${project.contractDuration} ${declineWord(
								project.contractDuration,
								{ base: 'д', one: 'ень', two: 'ня', five: 'ней' },
							)}`,
							form:
								ability.can('update', 'Project', 'contractDuration') &&
								!project.isContractSigned ? (
									<NumberInputEditableField<FormState>
										name="contractDuration"
										placeholder="Длительность договора"
										path="contractDuration"
									/>
								) : undefined,
							paths: ['contractDuration'],
						},
						{
							name: 'Подписано',
							content: project.isContractSigned ? 'Да' : 'Нет',
							form:
								user.isAdmin || user.role === 'Director' ? (
									<SwitchEditableField<FormState>
										content="Подписано"
										name="isContractSigned"
										path="isContractSigned"
									/>
								) : undefined,
							paths: ['isContractSigned'],
						},
						{
							name: 'Крайний срок',
							note: 'Дата подписания + длительность, без учета доп соглашений',
							content: project.contractDeadline
								? formatDateDefault(project.contractDeadline)
								: undefined,
						},
					]}
				/>
			)}
			<Divider />
			{project && (
				<EditableDefinitionList
					className="px-5 py-4"
					entity={project}
					onSave={onSave}
					isLoading={isPending}
					nameMaxWidth={225}
					items={[
						{
							name: 'Доп. соглашения',
							content: (
								<ProjectSupplementaryAgreementProperty projectId={projectId} />
							),
						},
						{
							name: 'Итоговая сумма',
							note: 'Сумма договора с учетом доп. соглашений',
							content: project.amount ? formatPrice(project.amount) : undefined,
						},
						{
							name: 'Итоговый крайний срок',
							note: 'Дата подписания договора + длительность + изменения по итогам всех доп. соглашений',
							content: project.realDeadline
								? formatDateDefault(project.realDeadline)
								: undefined,
						},
					]}
				/>
			)}
			<div className="px-5 pb-4">
				<CreateProjectAgreementButton
					projectId={projectId}
					size="m"
					view="outlined-action"
				/>
			</div>
		</ScrollArea>
	);
}

// function PaymentsTab({ projectId }: { projectId: number }) {
// 	const { data: planPayments } = useGetPlanPayments(
// 		{ projectContractId: projectId },
// 		{
// 			query: {
// 				select: (data) => transformPayments(data, true),
// 			},
// 		},
// 	);
// 	return (
// 		<PaymentsTable
// 			description="Тут будут плановые и фактические платежи по договору подряда"
// 			data={planPayments ?? []}
// 		/>
// 	);
// }

function FilesTab({ projectId }: { projectId: number }) {
	const { data: project } = useGetProject(projectId);
	const user = useUser();

	const isButtonDisabled =
		!project ||
		!project.contractAmount ||
		!project.contractDeadline ||
		!project.contractDuration ||
		!project.contractNumber ||
		!project.contractSignedDate;

	return (
		<ScrollArea className="size-full">
			<DefinitionList nameMaxWidth={225} className="px-5 py-4">
				<DefinitionList.Item name="Шаблон">
					<div className="flex items-center gap-2">
						{project?.contractTemplate ? (
							<>
								<Link
									href="#"
									onClick={() =>
										saveFile(
											getStorageObjectViewUrl(
												(project.contractTemplate as FileEntity).object.id,
											),
											(project.contractTemplate as FileEntity).title,
										)
									}
								>
									{project.contractTemplate?.title}
									{!project.contractTemplate.title.includes(
										project.contractTemplate.object.extension,
									)
										? project.contractTemplate.object.extension
										: ''}
								</Link>
								<Tooltip content="История изменений" openDelay={200}>
									<Button
										onClick={() =>
											NiceModal.show(FileVersionsModal, {
												fileId: (project.contractTemplate as FileEntity).id,
											})
										}
									>
										<Icon data={ClockArrowRotateLeft} />
									</Button>
								</Tooltip>
							</>
						) : (
							EmptyColumnSymbol
						)}
						{project && (
							<GenerateDocumentButton
								disabled={isButtonDisabled}
								project={project}
							/>
						)}
					</div>
				</DefinitionList.Item>

				<DefinitionList.Item name="Скан">
					<div className="flex items-center gap-2">
						{project?.contractScan ? (
							<>
								<Link
									href="#"
									onClick={() =>
										saveFile(
											getStorageObjectViewUrl(
												(project.contractScan as FileEntity).object.id,
											),
											(project.contractScan as FileEntity).title,
										)
									}
								>
									{project.contractScan?.title}
									{!project.contractScan.title.includes(
										project.contractScan.object.extension,
									)
										? project.contractScan.object.extension
										: ''}
								</Link>
								<Tooltip content="История изменений" openDelay={200}>
									<Button
										onClick={() =>
											NiceModal.show(FileVersionsModal, {
												fileId: (project.contractScan as FileEntity).id,
											})
										}
									>
										<Icon data={ClockArrowRotateLeft} />
									</Button>
								</Tooltip>
							</>
						) : (
							EmptyColumnSymbol
						)}
						{project && (
							<UploadDocumentScanButton
								disabled={
									isButtonDisabled || (!!project.contractScan && !user.isAdmin)
								}
								scanId={project.contractScan?.id}
								folderId={project.documentsFolderId}
								contractScanId={project.id}
							/>
						)}
					</div>
				</DefinitionList.Item>
			</DefinitionList>
		</ScrollArea>
	);
}
