'use client';

import { useCallback } from 'react';

import { CompanyEditableField } from '@/app-configuration/editable-fields/company';
import { DefinitionListFileEditableField } from '@/app/(authenticated)/projects/construction/[id]/(dashboard)/_components/about-project/editable-fields/file-field';
import { ProjectSupplementaryAgreementProperty } from '@/app/(authenticated)/projects/construction/[id]/(dashboard)/_components/about-project/properties/supplementary-agreements';
import { truncateMiddle } from '@/components/(storage)/file-card';
import { Link } from '@/components/ui/link';
import { LinkButton } from '@/components/ui/link-button';
import { Section } from '@/components/ui/section';
import { routes } from '@/lib/routes';
import { dynamicComponent } from '@/utils/dynamic-component';
import { getStorageObjectViewUrl } from '@/utils/get-storage-object-view-url';
import { saveFile } from '@/utils/save-file';
import NiceModal from '@ebay/nice-modal-react';
import { ClockArrowRotateLeft, Plus } from '@gravity-ui/icons';
import { Button, DefinitionList, Icon } from '@gravity-ui/uikit';
import { EmptyColumnSymbol } from '@manage-easy/data-table';
import {
	DatePickerEditableField,
	EditableDefinitionList,
} from '@manage-easy/editable-fields';
import { useGetProjectDocumentationFiles } from '@manage-easy/sdk/hooks/projectDocumentationFiles';
import {
	useGetProject,
	useUpdateProject,
} from '@manage-easy/sdk/hooks/projects';
import { type ProjectEntity } from '@manage-easy/sdk/types';
import { SingleWidget } from '@manage-easy/ui';
import { formatDateDefault, formatPrice } from '@manage-easy/utils';
import dayjs from 'dayjs';
import { ProjectClientProperty } from './properties/client';

const FileVersionsModal = dynamicComponent(
	() =>
		import('@/app-configuration/modals/file-versions').then(
			(e) => e.FileVersionsModal,
		),
	{ ssr: false },
);

type FormState = NonNullable<Omit<ProjectEntity, 'contacts'>>;

export function AboutProjectWidget({
	projectId,
	className,
}: { projectId: number; className?: string }) {
	const { data: project } = useGetProject(projectId);
	const { mutateAsync: updateProject, isPending } = useUpdateProject();

	const onSave = useCallback(
		async ({ client, company, ...values }: Partial<FormState>) => {
			await updateProject({
				id: projectId,
				data: {
					...values,
					clientId: client?.id ?? undefined,
					companyId: company?.id ?? undefined,
					// architecturalProjectId: values.architecturalProjectId ?? undefined,
				},
			});
		},
		[projectId, updateProject],
	);

	function formatPeriod(
		startDate: number | Date | null,
		endDate: number | Date | null,
	) {
		if (!startDate && !endDate) return EmptyColumnSymbol;

		const now = dayjs();
		const start = startDate ? dayjs(startDate) : null;
		const end = endDate ? dayjs(endDate) : null;

		if (!start && end) {
			const endFormatted = end.format('D MMM YYYY');
			return `– ${endFormatted}`;
		}

		if (start && !end) {
			const startFormatted = start.format('D MMM YYYY');
			return `${startFormatted} –`;
		}

		if (start && end) {
			const startYear = start.year();
			const endYear = end.year();
			const currentYear = now.year();

			const startFormatted = start.format('D MMM');
			const endFormatted = end.format('D MMM');
			const startWithYear = start.format('DD.MM.YYYY');
			const endWithYear = end.format('DD.MM.YYYY');
			const endWithYearShort = end.format('D MMM YYYY');

			if (startYear === endYear) {
				return `${startFormatted} – ${endFormatted} ${startYear}`;
			}

			if (startYear === currentYear) {
				if (endYear === currentYear) {
					return `${startFormatted} – ${endFormatted}`;
				}
				return `${startFormatted} – ${endWithYearShort}`;
			}

			return `${startWithYear} – ${endWithYear}`;
		}
	}

	return (
		<SingleWidget title="О проекте" className={className}>
			{project && (
				<>
					{/* <div className="px-[20px] pt-[8px]">
					<ProjectCover
						projectId={project.id}
						coverId={project.coverId ?? undefined}
					/>
				</div> */}
					<EditableDefinitionList
						responsive
						className="px-[20px] pt-[16px]"
						entity={project}
						onSave={onSave}
						isLoading={isPending}
						nameMaxWidth={200}
						items={[
							{
								name: 'Сроки по договору',
								content: formatPeriod(
									project.contractSignedDate ?? null,
									project.realDeadline ?? null,
								),
							},
							{
								name: 'Фактические сроки',
								content: formatPeriod(
									project.contractSignedDate ?? null,
									project.realDeadline ?? null,
								),
								hidden: project.status === 'Draft',
							},
							{
								name: 'Крайний срок',
								content: project.deadline
									? formatDateDefault(project.deadline)
									: undefined,
								form: <DatePickerEditableField<FormState> path="deadline" />,
								paths: ['deadline'],
							},
							{
								name: 'Компания',
								content: project.company ? (
									<Link href={routes.company(project.company.id)}>
										{project.company.title}
									</Link>
								) : (
									EmptyColumnSymbol
								),
								form: <CompanyEditableField<FormState> path="company.id" />,
								paths: ['company'],
							},
						]}
					/>
					<EditableDefinitionList
						className="px-[20px] py-[8px]"
						entity={project}
						onSave={onSave}
						isLoading={isPending}
						nameMaxWidth={200}
						direction="vertical"
						items={[
							{
								name: 'Дополнительные соглашения',
								content: (
									<ProjectSupplementaryAgreementProperty
										projectId={projectId}
									/>
								),
							},
						]}
					/>
					<EditableDefinitionList
						className="px-[20px] pb-[16px]"
						entity={project}
						onSave={onSave}
						isLoading={isPending}
						nameMaxWidth={200}
						items={[
							{
								name: 'Бюджет',
								content: project.amount
									? formatPrice(project.amount)
									: undefined,
							},
						]}
					/>
				</>
			)}
			<Section title="Заказчик">
				{project && (
					<ProjectClientProperty
						isLoading={isPending}
						onSave={onSave}
						client={project.client}
					/>
				)}
				{/* {project && (
					<EditableDefinitionList
						className="px-[20px] py-[16px]"
						entity={project}
						onSave={onSave}
						isLoading={isPending}
						nameMaxWidth={120}
						items={[
							{
								name: 'Контрагент',
								content: project.client ? (
									<Link href={routes.counterparty(project.client.id)}>
										{project.client.title}
									</Link>
								) : (
									EmptyColumnSymbol
								),
								form: (
									<CounterpartyEditableField<FormState>
										categories={[CounterpartyCategory.Client]}
										path="client.id"
										placeholder="Выберите заказчика"
									/>
								),
								paths: ['client'],
							},
							{
								name: 'Телефон',
								content: <ProjectPhoneProperty phone={project.client?.phone} />,
							},
							{
								name: 'Почта',
								content: <ProjectEmailProperty email={project.client?.email} />,
							},
						]}
					/>
				)} */}
			</Section>
			<Section title="Проектная документация">
				<ProjectDocumentations projectId={projectId} />
			</Section>
		</SingleWidget>
	);
}

function ProjectDocumentations({ projectId }: { projectId: number }) {
	const { data: projectDocumentsFolderId } = useGetProject(projectId, {
		query: { select: (data) => data.architecturalDocumentsFolderId },
	});
	const { data } = useGetProjectDocumentationFiles(projectId);
	if (!data) return null;

	return (
		<div className="flex flex-col gap-1 px-[20px] py-[16px] sm:gap-2">
			{data.length === 0 ? (
				<div>
					<LinkButton
						size="m"
						view="outlined-action"
						href={`/projects/construction/${projectId}/settings/documentation`}
					>
						<Icon data={Plus} />
						Добавить документацию
					</LinkButton>
				</div>
			) : (
				<>
					{data.map((item) => (
						<DefinitionList responsive key={item.id} nameMaxWidth={150}>
							<DefinitionList.Item name={item.title}>
								<DefinitionListFileEditableField
									itemTitle={item.title}
									fileId={item.file?.id}
									projectDocumentationId={item.id}
									projectId={projectId}
									folderId={projectDocumentsFolderId}
									title={item.file?.title ?? item.title ?? ''}
									field={
										item.file ? (
											<div className="flex items-center gap-1.5 sm:gap-4">
												<Link
													key={item.id}
													onClick={() => {
														if (item.file) {
															return saveFile(
																getStorageObjectViewUrl(item.file.object.id),
																item.file?.title,
															);
														}
													}}
													href="#"
												>
													{truncateMiddle(item.file.title, 25)}
												</Link>
												<Button
													view="flat-secondary"
													onClick={async () => {
														if (item.file) {
															await NiceModal.show(FileVersionsModal, {
																fileId: item.file.id,
															});
														}
													}}
												>
													<Icon data={ClockArrowRotateLeft} />
												</Button>
											</div>
										) : undefined
									}
								/>
							</DefinitionList.Item>
						</DefinitionList>
					))}
				</>
			)}
		</div>
	);
}
