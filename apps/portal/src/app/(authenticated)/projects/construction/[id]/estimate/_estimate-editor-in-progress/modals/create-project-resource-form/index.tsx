import { ResourceTypeLabel } from '@/app-configuration/labels/resource-type';
import { ResourcesList } from '@/app-configuration/lists/resources-list';
import { ArrowLeft } from '@gravity-ui/icons';
import { Button, Icon, Skeleton, Text } from '@gravity-ui/uikit';
import { Form, SubmitButton, zodResolver } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import { useCreateProjectResource } from '@manage-easy/sdk/hooks/projectsResources';
import { getProjectStagesQueryKey } from '@manage-easy/sdk/hooks/projectsStages';
import { useGetResource } from '@manage-easy/sdk/hooks/resources';
import {
	CreateProjectResourceDto,
	ResourceEntity,
} from '@manage-easy/sdk/types';
import { createProjectResourceDtoSchema } from '@manage-easy/sdk/zod';
import { useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';
import { AddEstimateItemHeader } from './add-resource-header';
import { EstimateEditorResourceQuantity } from './resource-inputs/quantity';
import { EstimateEditorResourceSupplier } from './resource-inputs/supplier';
import { EstimateEditorResourceUnitMeasure } from './resource-inputs/unit-measure';
import { EstimateEditorResourceUnitPrice } from './resource-inputs/unit-price';

export function CreateProjectResourceForm({
	workId,
	projectId,
	onSuccess,
}: {
	workId: number;
	projectId: number;
	onSuccess?: () => void;
}) {
	const form = useForm({
		resolver: zodResolver(
			z.object({
				resourceId: z.coerce.number().optional(),
			}),
		),
		mode: 'onChange',
	});
	const resourceId = form.watch('resourceId');

	if (!resourceId) {
		return (
			<Form className="w-full" form={form}>
				<ResourcesList name="resourceId" control={form.control} />
			</Form>
		);
	}

	return (
		<CreateProjectResourceFormLayer1
			resourceId={resourceId}
			projectId={projectId}
			onClose={() => form.setValue('resourceId', undefined)}
			workId={workId}
			onSuccess={onSuccess}
		/>
	);
}

function CreateProjectResourceFormLayer1({
	resourceId,
	projectId,
	onClose,
	workId,
	onSuccess,
}: {
	resourceId: number;
	projectId: number;
	onClose: () => void;
	workId: number;
	onSuccess?: () => void;
}) {
	const { data: resource } = useGetResource(resourceId);

	if (!resource) {
		return <LoadingResourceForm onClose={onClose} />;
	}

	return (
		<CreateProjectResourceFormLayer2
			projectId={projectId}
			onClose={onClose}
			workId={workId}
			onSuccess={onSuccess}
			resource={resource}
		/>
	);
}

function LoadingResourceForm({ onClose }: { onClose: () => void }) {
	return (
		<div className="flex w-full flex-col gap-4 p-[24px]">
			<div>
				<Button type="button" onClick={onClose} view="flat" size="m">
					<Icon data={ArrowLeft} />
					<Text variant="subheader-3">Загрузка...</Text>
				</Button>
			</div>
			<AddEstimateItemHeader />
			<div className="flex h-full flex-col gap-[24px] overflow-y-auto py-2.5">
				<div className="w-full rounded-[8px] border border-[#97B4FF]/50 py-[12px]">
					<div className="w-full px-6 py-2">
						<Skeleton className="h-4 w-full" />
					</div>
				</div>
			</div>
			<div className="flex items-center justify-end gap-4 pb-[10px]">
				<Button size="l" onClick={onClose} className="min-w-[128px]">
					Отмена
				</Button>
				<Button
					className="min-w-[128px]"
					size="l"
					type="submit"
					view="action"
					loading
				>
					Добавить
				</Button>
			</div>
		</div>
	);
}

function CreateProjectResourceFormLayer2({
	projectId,
	onClose,
	workId,
	onSuccess,
	resource,
}: {
	projectId: number;
	onClose: () => void;
	workId: number;
	onSuccess?: () => void;
	resource: ResourceEntity;
}) {
	const form = useForm<CreateProjectResourceDto>({
		resolver: zodResolver(createProjectResourceDtoSchema),
		mode: 'onChange',
		defaultValues: {
			resourceId: resource.id,
			unitMeasureId: resource.unitMeasure.id,
			volume: 1,
			unitPrice: resource.unitPrice,
			isInteger: resource.isInteger,
			isOverhead: true,
		},
	});

	const queryClient = useQueryClient();
	const { mutateAsync: createProjectResource, isPending } =
		useCreateProjectResource({
			mutation: {
				onSuccess: async () => {
					form.reset();
					onSuccess?.();
					await queryClient.invalidateQueries({
						queryKey: getProjectStagesQueryKey(projectId),
					});
				},
			},
		});
	const unitMeasureId = form.watch('unitMeasureId');
	return (
		<Form
			className="flex max-h-[calc(100vh-20px*2)] w-full flex-col p-[24px]"
			form={form}
			onSubmit={form.handleSubmit((data) =>
				createProjectResource({ workId, data }),
			)}
		>
			<div className="mb-4">
				<Button type="button" onClick={onClose} view="flat" size="m">
					<Icon data={ArrowLeft} />
					<Text variant="subheader-3">{resource.title}</Text>
				</Button>
			</div>
			<AddEstimateItemHeader />
			<div className="flex-[1_1_auto] overflow-y-scroll">
				<div className="flex h-full flex-col gap-[24px] py-2.5">
					<div className="w-full rounded-[8px] border border-[#97B4FF]/50 py-[6px]">
						<div className="relative">
							<div className="group relative grid h-10 grid-cols-[minmax(180px,1fr)_150px_140px_150px_200px] justify-between px-[26px] py-0 text-sm leading-4 text-[rgba(0,0,0,0.8)]">
								<div className="size-full box-border flex flex-[0_0_100px] items-center pl-2.5">
									<ResourceTypeLabel value={resource.type} short size="xs" />
									<span
										className="block w-full select-text truncate pl-2.5 text-left"
										title={resource.title}
									>
										{resource.title}
									</span>
								</div>
								<EstimateEditorResourceQuantity
									allowDecimal={resource.isInteger}
								/>
								<EstimateEditorResourceUnitMeasure />

								<EstimateEditorResourceUnitPrice />

								<EstimateEditorResourceSupplier />
							</div>
						</div>
					</div>
				</div>
			</div>
			<div className="flex items-center justify-end gap-4 pt-[10px]">
				<Button
					size="l"
					onClick={onClose}
					className="min-w-[128px]"
					loading={isPending}
				>
					Отмена
				</Button>
				<SubmitButton className="min-w-[128px]" loading={isPending}>
					Добавить
				</SubmitButton>
			</div>
		</Form>
	);
}
