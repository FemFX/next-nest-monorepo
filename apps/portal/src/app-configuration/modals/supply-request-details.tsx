'use client';

import { ProjectAddressProperty } from '@/app/(authenticated)/projects/construction/[id]/(dashboard)/_components/about-project/properties/address';
import { ProjectClientPropertyInner } from '@/app/(authenticated)/projects/construction/[id]/(dashboard)/_components/about-project/properties/client';
import { AttachmentsSection } from '@/components/(attachments)/attachments-section';
import { UploadAttachmentButton } from '@/components/(attachments)/upload-attachment-button';
import { CommentInput } from '@/components/(comments)/comment-input';
import { Comments } from '@/components/(comments)/comments';
import { Link } from '@/components/ui/link';
import { routes } from '@/lib/routes';
import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { Button, Card, Divider, Modal, Text } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import {
	DatePickerEditableField,
	EditableDefinitionList,
	SelectEditableField,
} from '@manage-easy/editable-fields';
import { useGetProject } from '@manage-easy/sdk/hooks/projects';
import {
	useGetSupplyRequest,
	useUpdateSupplyRequest,
} from '@manage-easy/sdk/hooks/supplyRequests';
import {
	AttachmentableEntity,
	CommentEntity,
	CommentableEntity,
	SupplyRequestEntity,
} from '@manage-easy/sdk/types';
import { ScrollArea } from '@manage-easy/ui';
import { formatDateDefault } from '@manage-easy/utils';
import dynamic from 'next/dynamic';
import { Suspense, useCallback, useState } from 'react';
import { SupplyRequestStatusLabel } from '../labels/supply-request-status';
import { supplyRequestStatusOptions } from '../mappers/supply-request-status';

const MarkdownEditor = dynamic(() =>
	import('@manage-easy/markdown-editor').then((e) => e.MarkdownEditor),
);
const MarkdownPreview = dynamic(() =>
	import('@manage-easy/markdown-editor').then((e) => e.MarkdownPreview),
);

type FormState = SupplyRequestEntity;

export const SupplyRequestModal = NiceModal.create<{ requestId: number }>(
	({ requestId }) => {
		const [replyTo, setReplyTo] = useState<CommentEntity | null>(null);
		const modal = useModal();
		const { data } = useGetSupplyRequest(requestId);
		const { data: project } = useGetProject(data?.projectId as number, {
			query: { enabled: !!data?.projectId },
		});

		const { mutateAsync: updateRequest, isPending } = useUpdateSupplyRequest();

		const onSave = useCallback(
			async (values: Partial<FormState>) => {
				await updateRequest({
					id: requestId,
					data: {
						deliveryDate: values.deliveryDate,
						deadline: values.deadline,
						acceptedAt: values.acceptedAt,
						content: values.content,
						status: values.status,
					},
				});
			},
			[requestId, updateRequest],
		);
		if (!data) return null;
		return (
			<Modal
				open={modal.visible}
				onClose={modal.hide}
				onOutsideClick={modal.hide}
				contentOverflow="auto"
				contentClassName={cn(
					'w-[calc(100vw-16px)] md:w-[calc(100vw-300px)] rounded-[16px]! flex h-full gap-[30px] px-[24px] pb-[14px] pt-[20px] max-md:flex-col',
				)}
			>
				<div className="flex w-[calc(100%-30px-450px)] flex-col gap-[12px]">
					<SupplyRequestStatusLabel className="w-fit" value={data.status} />
					<Text variant="subheader-3">Новая заявка на снабжение</Text>

					<ScrollArea className="h-full">
						<div className="flex w-full flex-col gap-[12px] pr-[12px]">
							<Divider />
							<Description requestId={data.id} />
							<Divider />
							<div className="flex justify-start">
								<UploadAttachmentButton
									entity={AttachmentableEntity.SupplyRequest}
									entityId={data.id}
								/>
							</div>
							<AttachmentsSection
								entity={AttachmentableEntity.SupplyRequest}
								entityId={data.id}
								limit={3}
								hideIfEmpty
								hideAttachmentButton
							/>
							<Comments
								setReplyTo={setReplyTo}
								entityCommentType={CommentableEntity.SupplyRequest}
								entityId={data.id}
							/>
						</div>
					</ScrollArea>
					<Divider />

					<CommentInput
						setReplyTo={setReplyTo}
						replyTo={replyTo}
						entityId={data.id}
						type={CommentableEntity.SupplyRequest}
					/>
				</div>
				<Card className="flex flex-col gap-3 px-[24px] py-[20px] md:w-[450px]">
					{data && (
						<EditableDefinitionList
							responsive
							nameMaxWidth={215}
							entity={data}
							onSave={onSave}
							isLoading={isPending}
							items={[
								{
									name: 'Статус',
									content: <SupplyRequestStatusLabel value={data.status} />,
									form: (
										<SelectEditableField<FormState>
											options={supplyRequestStatusOptions}
											path="status"
											name="status"
										/>
									),
									paths: ['status'],
								},
								{
									name: 'Номер',
									content: data.id,
								},
								{
									name: 'Желаемая дата доставки',
									content: data?.deadline
										? formatDateDefault(data.deadline)
										: undefined,
									form: (
										<DatePickerEditableField<FormState>
											path="deadline"
											name="deadline"
										/>
									),
									paths: ['deadline'],
								},
								{
									name: 'Реальная дата доставки',
									content: data?.deliveryDate
										? formatDateDefault(data.deliveryDate)
										: undefined,
									form: (
										<DatePickerEditableField<FormState>
											path="deliveryDate"
											name="deliveryDate"
										/>
									),
									paths: ['deliveryDate'],
								},
								{
									name: 'Дата создания заявки',
									content: formatDateDefault(data.createdAt),
								},
								{
									name: 'Дата обновления заявки',
									content: formatDateDefault(data.updatedAt),
								},
								{
									name: 'Дата принятия в работу',
									content: data.acceptedAt
										? formatDateDefault(data.acceptedAt)
										: undefined,
									form: (
										<DatePickerEditableField<FormState>
											path="acceptedAt"
											name="acceptedAt"
										/>
									),
									paths: ['acceptedAt'],
								},
							]}
						/>
					)}
					<Text variant="subheader-3" className="my-3!">
						Информация об строительном объекте
					</Text>
					{data && project && (
						<EditableDefinitionList
							responsive
							nameMaxWidth={215}
							entity={data}
							onSave={onSave}
							isLoading={isPending}
							items={[
								{
									name: 'Проект',
									content: (
										<Link href={routes.constructionProject(project.id)}>
											{project.title}
										</Link>
									),
								},
								{
									name: 'Адрес объекта',
									content: <ProjectAddressProperty project={project} />,
								},
								{
									name: 'Клиент',
									content: data.client ? (
										<ProjectClientPropertyInner client={data.client} />
									) : undefined,
								},
								{
									name: 'Компания',
									content: project.company?.title ? (
										<Link href={routes.company(project.company.id)}>
											{project.company?.title}
										</Link>
									) : undefined,
								},
							]}
						/>
					)}
				</Card>
			</Modal>
		);
	},
);
function Description({
	requestId,
}: {
	requestId: number;
}) {
	const { data: description } = useGetSupplyRequest(requestId, {
		query: {
			select: (data) => data.content,
		},
	});

	const [isEditing, setIsEditing] = useState(false);

	if (isEditing) {
		return (
			<DescriptionEditor
				requestId={requestId}
				description={description ?? ''}
				onClose={() => setIsEditing(false)}
			/>
		);
	}

	if (!description) {
		return (
			<div
				onClick={() => setIsEditing(true)}
				onKeyDown={() => setIsEditing(true)}
				className="duration-[0.3s] ease-[ease] cursor-pointer rounded-lg px-1 transition-[background] hover:bg-[var(--g-color-base-generic)]"
			>
				<Text variant="body-2" color="secondary">
					Добавьте сообщение к заявку, чтобы было понятно, что нужно заказать
				</Text>
			</div>
		);
	}

	return (
		// biome-ignore lint/a11y/useKeyWithClickEvents: <explanation>
		<div
			onClick={() => setIsEditing(true)}
			className="duration-[0.3s] ease-[ease] cursor-pointer rounded-lg px-1 transition-[background] hover:bg-[var(--g-color-base-generic)]"
		>
			<Suspense>
				<MarkdownPreview value={description} />
			</Suspense>
		</div>
	);
}

function DescriptionEditor({
	description,
	requestId,
	onClose,
}: {
	description: string;
	requestId: number;
	onClose: () => void;
}) {
	const [value, setValue] = useState<string>(description);

	const { mutateAsync: updateSupplyRequest, isPending } =
		useUpdateSupplyRequest();

	return (
		<form
			onSubmit={async (e) => {
				e.preventDefault();
				await updateSupplyRequest({
					id: requestId,
					data: { content: value },
				}).then(onClose);
			}}
			onReset={(e) => {
				e.preventDefault();
				setValue(description);
				onClose();
			}}
		>
			<Suspense>
				<MarkdownEditor defaultValue={description} onChange={setValue} />
			</Suspense>
			<div className="flex flex-col gap-4">
				<Divider />
				<div className="flex items-center gap-4">
					<Button view="flat" type="reset" loading={isPending}>
						Отменить
					</Button>
					<Button view="action" type="submit" loading={isPending}>
						Сохранить
					</Button>
				</div>
				<Divider />
			</div>
		</form>
	);
}
