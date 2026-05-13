'use client';

import { CreatePlanPaymentButton } from '@/app-configuration/create-buttons/create-plan-payment-button';
import { FileVersionsModal } from '@/app-configuration/modals/file-versions';
import { SpecificationsTable } from '@/app/(authenticated)/projects/construction/[id]/documents/_components/specification-table';
import { useUser } from '@/components/providers/session.provider';
import { getStorageObjectViewUrl } from '@/utils/get-storage-object-view-url';
import { saveFile } from '@/utils/save-file';
import NiceModal from '@ebay/nice-modal-react';
import { ClockArrowRotateLeft } from '@gravity-ui/icons';
import {
	Button,
	Card,
	Checkbox,
	DefinitionList,
	Icon,
	Link,
	Text,
	Tooltip,
} from '@gravity-ui/uikit';
import { Tabs } from '@gravity-ui/uikit/legacy';
import { EmptyColumnSymbol } from '@manage-easy/data-table';
import { declineWord } from '@manage-easy/decline-word';
import {
	DatePickerEditableField,
	EditableDefinitionList,
	NumberInputEditableField,
	SwitchEditableField,
	TextAreaEditableField,
	TextInputEditableField,
} from '@manage-easy/editable-fields';
import {
	useGetProjectAgreement,
	useUpdateProjectAgreement,
} from '@manage-easy/sdk/hooks/projectAgreements';
import { useGetProject } from '@manage-easy/sdk/hooks/projects';
import {
	FileEntity,
	PlanPaymentType,
	type ProjectAgreementEntity,
} from '@manage-easy/sdk/types';
import { ScrollArea } from '@manage-easy/ui';
import { formatDateDefault, formatPrice } from '@manage-easy/utils';
import { useCallback, useState } from 'react';
import { GenerateAgreementButton } from '../_components/generate-agreement-button';
import { UploadAgreementScanButton } from '../_components/upload-agreement-scan-button';

type FormState = ProjectAgreementEntity;

function getFieldContent(data: FormState) {
	if (+data.amountChange === 0) {
		return EmptyColumnSymbol;
	}

	const payedPayments = data.planPayments.filter((e) => e.isPaid).length;
	const notPayedPayments = data.planPayments.filter((e) => !e.isPaid).length;
	const totalPayments = data.planPayments.length;

	const result = `${+data.amountChange > 0 ? '+' : ''}${formatPrice(+data.amountChange)}`;

	if (notPayedPayments === 0) {
		return `${result} (не требует оплаты)`;
	}
	if (notPayedPayments === 1 && totalPayments === 1) {
		return `${result} (не оплачено)`;
	}

	return `${result} (${payedPayments}/${totalPayments} оплачено)`;
}

export function ProjectAgreementInnerPage({
	agreementId,
	projectId,
}: {
	agreementId: number;
	projectId: number;
}) {
	const [tab, setTab] = useState<'main' | 'payments' | 'tz' | 'files'>('main');

	const { data } = useGetProjectAgreement(agreementId, {
		query: {
			select: (agreement) => ({
				agreementNumber: agreement.number,
				isSigned: agreement.isSigned,
			}),
		},
	});

	return (
		<div className="flex w-full flex-col gap-[16px]">
			<Card view="raised" className="py-[16px]">
				<div className="flex justify-between px-[20px]">
					<div className="py-[5px]">
						<Text variant="subheader-3">
							Дополнительное соглашение
							{data?.agreementNumber ? ` №${data?.agreementNumber}` : ''}
						</Text>
					</div>
					{tab === 'payments' && (
						<div className="flex items-center gap-[16px]">
							<CreatePlanPaymentButton
								size="m"
								type={PlanPaymentType.Income}
								projectAgreementId={agreementId}
								projectId={projectId}
							/>
						</div>
					)}
				</div>
				<div className="px-5">
					<Tabs
						activeTab={tab}
						onSelectTab={(e) =>
							setTab(e as 'payments' | 'main' | 'files' | 'tz')
						}
						items={[
							{ id: 'main', title: 'Основное' },
							{ id: 'tz', title: 'Изменения в ТЗ' },
							...(!data?.isSigned ? [{ id: 'files', title: 'Файлы' }] : []),
							// { id: 'payments', title: 'Платежи' },
						]}
					/>
				</div>
			</Card>
			{tab === 'main' && <MainInfoTab agreementId={agreementId} />}
			<Card view="raised">
				{tab === 'files' && (
					<FilesTab projectId={projectId} agreementId={agreementId} />
				)}
				{tab === 'tz' && <SpecificationsChangesTab agreementId={agreementId} />}
				{/* {tab === 'payments' && <PaymentsTab agreementId={agreementId} />} */}
			</Card>
		</div>
	);
}

function MainInfoTab({ agreementId }: { agreementId: number }) {
	const user = useUser();
	const { data: agreement } = useGetProjectAgreement(agreementId);

	const { mutateAsync: updateProjectAgreement, isPending } =
		useUpdateProjectAgreement();

	const onSave = useCallback(
		async (values: Partial<FormState>) => {
			await updateProjectAgreement({
				id: agreementId,
				data: {
					...values,
					signedDate: values.signedDate ?? undefined,
				},
			});
		},
		[updateProjectAgreement, agreementId],
	);

	return (
		<ScrollArea className="size-full">
			<div className="flex flex-col gap-[16px]">
				<Card view="raised">
					{agreement && (
						<EditableDefinitionList
							className="px-5 py-4"
							entity={agreement}
							onSave={onSave}
							isLoading={isPending}
							nameMaxWidth={225}
							items={[
								{
									name: 'Название (краткая суть)',
									content: agreement.title,
									...(!agreement.isSigned
										? {
												form: (
													<TextInputEditableField<FormState>
														path="title"
														placeholder="Введите название (краткая суть)"
													/>
												),
											}
										: {}),
									paths: ['title'],
								},
								{
									name: 'Номер',
									content: agreement.number,
									...(!agreement.isSigned
										? {
												form: (
													<TextInputEditableField<FormState>
														path="number"
														placeholder="Введите номер"
													/>
												),
											}
										: {}),

									paths: ['number'],
								},
								{
									name: 'Изменение суммы',
									content: getFieldContent(agreement),
									...(!agreement.isSigned
										? {
												form: (
													<NumberInputEditableField<FormState>
														path="amountChange"
														priceFormat
													/>
												),
											}
										: {}),
									paths: ['amountChange'],
								},
								{
									name: 'Изменение сроков (дни)',
									content:
										agreement.durationChange === 0
											? EmptyColumnSymbol
											: `${agreement.durationChange > 0 ? '+' : ''}${agreement.durationChange} ${declineWord(
													agreement.durationChange,
													{ base: 'д', one: 'ень', two: 'ня', five: 'ней' },
												)}`,

									...(!agreement.isSigned
										? {
												form: (
													<NumberInputEditableField<FormState>
														path="durationChange"
														placeholder="Изменение сроков (дни)"
													/>
												),
											}
										: {}),
									paths: ['durationChange'],
								},
								{
									name: 'Дата подписания',
									content: agreement.signedDate
										? formatDateDefault(agreement.signedDate)
										: undefined,
									...(!agreement.isSigned
										? {
												form: (
													<DatePickerEditableField<FormState>
														name="signedDate"
														placeholder="Дата подписания"
														path="signedDate"
													/>
												),
											}
										: {}),
									paths: ['signedDate'],
								},
								{
									name: 'Подписано',
									content: (
										<Checkbox size="l" checked={agreement.isSigned} disabled />
									),
									...(user.isAdmin
										? {
												form: (
													<SwitchEditableField<FormState>
														name="isSigned"
														content="Подписано"
														path="isSigned"
													/>
												),
											}
										: {}),
									paths: ['isSigned'],
								},
								{
									name: 'Добавлены позиции в ТЗ?',
									content: agreement.newTermsAdded ? 'Да' : 'Нет',
								},
								{
									name: 'Изменены позиции ТЗ?',
									content: agreement.termsChanged ? 'Да' : 'Нет',
								},
							]}
						/>
					)}
				</Card>
				<Card view="raised">
					{agreement && (
						<EditableDefinitionList
							className="px-5 py-4"
							entity={agreement}
							onSave={onSave}
							isLoading={isPending}
							nameMaxWidth={225}
							direction="vertical"
							items={[
								{
									name: 'Текст',
									content: agreement.documentText,
									form: (
										<TextAreaEditableField<FormState>
											path="documentText"
											placeholder="Введите текст"
										/>
									),
									paths: ['documentText'],
								},
							]}
						/>
					)}
				</Card>
			</div>
		</ScrollArea>
	);
}

// function PaymentsTab({ agreementId }: { agreementId: number }) {
// 	const { data: planPayments } = useGetPlanPayments(
// 		{ projectAgreementId: agreementId },
// 		{
// 			query: {
// 				select: (data) => transformPayments(data, true),
// 			},
// 		},
// 	);

// 	return (
// 		<PaymentsTable
// 			description="Тут будут плановые и фактические платежи по доп. соглашению"
// 			data={planPayments ?? []}
// 		/>
// 	);
// }

function SpecificationsChangesTab({ agreementId }: { agreementId: number }) {
	return (
		<ScrollArea className="size-full">
			<SpecificationsTable agreementId={agreementId} />
		</ScrollArea>
	);
}

function FilesTab({
	agreementId,
	projectId,
}: { projectId: number; agreementId: number }) {
	const { data: agreement } = useGetProjectAgreement(agreementId);
	const user = useUser();
	const { data: folderId } = useGetProject(projectId, {
		query: {
			select: (data) => data.documentsFolderId,
		},
	});
	const isButtonDisabled = !agreement || !agreement.signedDate;

	return (
		<ScrollArea className="size-full">
			<DefinitionList nameMaxWidth={225} className="px-5 py-4">
				<DefinitionList.Item name="Шаблон">
					<div className="flex items-center gap-2">
						{agreement?.template ? (
							<>
								<Link
									href="#"
									onClick={async () => {
										await saveFile(
											getStorageObjectViewUrl(
												(agreement.template as FileEntity).object.id,
											),
											(agreement.template as FileEntity).title,
										);
									}}
								>
									{agreement.template?.title}
									{!agreement.template.title.includes(
										agreement.template.object.extension,
									)
										? agreement.template.object.extension
										: ''}
								</Link>
								<Tooltip content="История изменений" openDelay={200}>
									<Button
										onClick={() =>
											NiceModal.show(FileVersionsModal, {
												fileId: (agreement.template as FileEntity).id,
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
						{agreement && (
							<GenerateAgreementButton
								disabled={isButtonDisabled}
								agreement={agreement}
								projectId={projectId}
							/>
						)}
					</div>
				</DefinitionList.Item>

				<DefinitionList.Item name="Скан">
					<div className="flex items-center gap-2">
						{agreement?.scan ? (
							<>
								<Link
									href="#"
									onClick={() =>
										saveFile(
											getStorageObjectViewUrl(
												(agreement.scan as FileEntity).object.id,
											),
											(agreement.scan as FileEntity).title,
										)
									}
								>
									{agreement.scan?.title}
									{!agreement.scan.title.includes(
										agreement.scan.object.extension,
									)
										? agreement.scan.object.extension
										: ''}
								</Link>
								<Tooltip content="История изменений" openDelay={200}>
									<Button
										onClick={() =>
											NiceModal.show(FileVersionsModal, {
												fileId: (agreement.scan as FileEntity).id,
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
						{folderId && agreement && (
							<UploadAgreementScanButton
								disabled={
									isButtonDisabled || (!!agreement.scan && !user.isAdmin)
								}
								folderId={folderId}
								agreementScanId={agreement.id}
								projectId={projectId}
								scanId={agreement.scan?.id}
							/>
						)}
					</div>
				</DefinitionList.Item>
			</DefinitionList>
		</ScrollArea>
	);
}
