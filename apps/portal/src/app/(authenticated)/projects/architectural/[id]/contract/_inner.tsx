'use client';

import { useUser } from '@/components/providers/session.provider';
import { Card } from '@/components/ui/card';
import { Link } from '@/components/ui/link';
import { useAbility } from '@/lib/casl/components/ability.provider';
import { dynamicComponent } from '@/utils/dynamic-component';
import { getStorageObjectViewUrl } from '@/utils/get-storage-object-view-url';
import { saveFile } from '@/utils/save-file';
import NiceModal from '@ebay/nice-modal-react';
import { ClockArrowRotateLeft } from '@gravity-ui/icons';
import {
	Button,
	Checkbox,
	DefinitionList,
	Icon,
	Text,
	Tooltip,
} from '@gravity-ui/uikit';
import { Tabs } from '@gravity-ui/uikit/legacy';
import { EmptyColumnSymbol } from '@manage-easy/data-table';
import { declineWord } from '@manage-easy/decline-word';
import {
	EditableDefinitionList,
	NumberInputEditableField,
	TextInputEditableField,
} from '@manage-easy/editable-fields';
import { SwitchEditableField } from '@manage-easy/editable-fields';
import {
	useGetArchitecturalProject,
	useUpdateArchitecturalProject,
} from '@manage-easy/sdk/hooks/architecturalProjects';
import { ArchitecturalProjectEntity, FileEntity } from '@manage-easy/sdk/types';
import { ScrollArea } from '@manage-easy/ui';
import { formatDateDefault, formatPrice } from '@manage-easy/utils';
import { useCallback, useState } from 'react';
import { ProjectNumberField } from './components/editable-fields/number-input';
import { SignedAtField } from './components/editable-fields/signedAt';
import { GenerateDocumentButton } from './components/generate-document-button';
import { UploadDocumentScanButton } from './components/upload-document-scan-button';

const FileVersionsModal = dynamicComponent(
	() =>
		import('@/app-configuration/modals/file-versions').then(
			(e) => e.FileVersionsModal,
		),
	{ ssr: false },
);

type FormState = ArchitecturalProjectEntity;

export const ArchitecturalProjectContractInnerPage = ({
	architecturalProjectId,
}: { architecturalProjectId: number }) => {
	const [tab, setTab] = useState<'main' | 'payments' | 'files'>('main');

	const { data } = useGetArchitecturalProject(architecturalProjectId, {
		query: {
			select: (project) => ({
				contractNumber: project.contractNumber,
				isContractSigned: project.isContractSigned,
			}),
		},
	});

	return (
		<div className="size-full flex overflow-hidden rounded-[12px] bg-white/70">
			<div className="size-full flex flex-col gap-[16px]">
				<Card view="raised" className="py-[16px]">
					<div className="flex justify-between px-[20px]">
						<div className="py-[5px]">
							<Text variant="subheader-3">
								Договор на оказание услуг проектирования
								{data?.contractNumber ? ` №${data?.contractNumber}` : ''}
							</Text>
						</div>
						{/* {tab === 'payments' && (
							<div className="flex items-center gap-[16px]">
								<CreatePlanPaymentButton
									architecturalProjectId={architecturalProjectId}
									architecturalProjectContractId={architecturalProjectId}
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
					{tab === 'main' && (
						<MainInfoTab architecturalProjectId={architecturalProjectId} />
					)}
					{tab === 'files' && (
						<FilesTab architecturalProjectId={architecturalProjectId} />
					)}
					{/* {tab === 'payments' && (
						<PaymentsTab architecturalProjectId={architecturalProjectId} />
					)} */}
				</Card>
			</div>
		</div>
	);
};
function MainInfoTab({
	architecturalProjectId,
}: { architecturalProjectId: number }) {
	const { data: project } = useGetArchitecturalProject(architecturalProjectId);
	const user = useUser();

	const { mutateAsync: updateArchitecturalProject, isPending } =
		useUpdateArchitecturalProject();

	const onSave = useCallback(
		async (values: Partial<FormState>) => {
			await updateArchitecturalProject({
				id: architecturalProjectId,
				data: {
					...values,
					clientId: values.client?.id ?? undefined,
				},
			});
		},
		[architecturalProjectId, updateArchitecturalProject],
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
							content:
								ability.can('update', 'Project', 'contractSignedDate') &&
								!project.isContractSigned ? (
									<SignedAtField
										project={project}
										title="Дата подписания договора"
									/>
								) : project.contractSignedDate ? (
									formatDateDefault(project.contractSignedDate)
								) : undefined,
							paths: ['contractSignedDate'],
						},
						{
							name: 'Стоимость по договору',
							content:
								ability.can('update', 'Project', 'contractAmount') &&
								!project.isContractSigned ? (
									<ProjectNumberField
										name="contractAmount"
										project={project}
										title="Стоимость договора"
										priceFormat
										content={
											project.contractAmount
												? formatPrice(project.contractAmount)
												: undefined
										}
									/>
								) : project.contractAmount ? (
									formatPrice(project.contractAmount)
								) : undefined,
							paths: ['contractAmount'],
						},
						{
							name: 'Номер договора',
							content: project.contractNumber ?? undefined,
							...(ability.can('update', 'Project', 'contractNumber') &&
							!project.isContractSigned
								? {
										form: (
											<TextInputEditableField<FormState>
												name="contractNumber"
												placeholder="Номер договора"
												path="contractNumber"
											/>
										),
									}
								: {}),
							paths: ['contractNumber'],
						},
						{
							name: 'Длительность договора',
							content: `${project.contractDuration} ${declineWord(
								project.contractDuration,
								{ base: 'д', one: 'ень', two: 'ня', five: 'ней' },
							)}`,
							...(ability.can('update', 'Project', 'contractDuration') &&
							!project.isContractSigned
								? {
										form: (
											<NumberInputEditableField<FormState>
												name="contractDuration"
												placeholder="Длительность договора"
												path="contractDuration"
											/>
										),
									}
								: {}),
							paths: ['contractDuration'],
						},
						{
							name: 'Подписано',
							content: (
								<Checkbox
									size="l"
									checked={project.isContractSigned}
									disabled
								/>
							),
							...(user.isAdmin
								? {
										form: (
											<SwitchEditableField<FormState>
												name="isContractSigned"
												content="Подписано"
												path="isContractSigned"
											/>
										),
									}
								: {}),
							paths: ['isContractSigned'],
						},
						{
							name: 'Крайний срок по договору',
							content: project.contractDeadline
								? formatDateDefault(project.contractDeadline)
								: undefined,
							// content: ability.can('update', 'Project', 'contractDeadline') ? (
							// 	<DeadlineField
							// 		project={project}
							// 		title="Крайний срок по договору"
							// 	/>
							// ) : project.contractDeadline? (
							// 	formatDateDefault(project.contractDeadline)
							// ) : undefined,
						},
					]}
				/>
			)}
		</ScrollArea>
	);
}
// function PaymentsTab({
// 	architecturalProjectId,
// }: { architecturalProjectId: number }) {
// 	const { data: planPayments } = useGetPlanPayments(
// 		{ architecturalProjectContractId: architecturalProjectId },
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

function FilesTab({
	architecturalProjectId,
}: { architecturalProjectId: number }) {
	const { data: project } = useGetArchitecturalProject(architecturalProjectId);
	const user = useUser();
	//TODO
	const isButtonDisabled =
		!project ||
		!project.contractAmount ||
		// !project.contractDeadline ||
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
								folderId={project.folder.id}
								contractScanId={architecturalProjectId}
							/>
						)}
					</div>
				</DefinitionList.Item>
			</DefinitionList>
		</ScrollArea>
	);
}
