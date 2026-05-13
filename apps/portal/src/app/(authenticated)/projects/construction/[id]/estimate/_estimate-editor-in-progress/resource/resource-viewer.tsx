import { ResourceTypeLabel } from '@/app-configuration/labels/resource-type';
import { useUser } from '@/components/providers/session.provider';
import Can from '@/lib/casl/components/can';
import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { CircleInfo, Comment } from '@gravity-ui/icons';
import { Button, Icon, Tooltip, useMobile } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import { Show } from '@manage-easy/gravity-ui-extended';
import {
	useDeleteProjectResource,
	useUpdateProjectResource,
} from '@manage-easy/sdk/hooks/projectsResources';
import { getProjectStagesQueryKey } from '@manage-easy/sdk/hooks/projectsStages';
import { type ProjectResourceEntity, Role } from '@manage-easy/sdk/types';
import { formatPrice } from '@manage-easy/utils';
import { useQueryClient } from '@tanstack/react-query';
import { EstimateEditorResourceQuantity } from './inputs/quantity';
import { EstimateEditorResourceSupplier } from './inputs/supplier';
import { EstimateEditorResourceUnitMeasure } from './inputs/unit-measure';
import { EstimateEditorResourceUnitPrice } from './inputs/unit-price';
import { EstimateEditorResourceCancelButton } from './resource-cancel-button';
import { EstimateEditorResourceDeleteButton } from './resource-delete-button';

const CommentProjectResourceModal = dynamicComponent(() =>
	import('@/app-configuration/modals/comment-project-resource').then(
		(e) => e.CommentProjectResourceModal,
	),
);
const ProjectResourceDetailsModal = dynamicComponent(() =>
	import('@/app-configuration/modals/project-resource-details').then(
		(e) => e.ProjectResourceDetailsModal,
	),
);

export function EstimateEditorResourceViewer({
	projectId,
	resource,
}: {
	projectId: number;
	resource: ProjectResourceEntity;
}) {
	const user = useUser();
	return (
		<div
			className={cn(
				'group relative grid h-10 grid-cols-[minmax(180px,1fr)_150px_140px_150px_200px_180px] justify-between px-[26px] py-0 text-sm leading-4 text-[rgba(0,0,0,0.8)] hover:bg-[#97B4FF]/10',
				{
					'opacity-70': resource.isCanceled,
				},
			)}
		>
			<div className="size-full box-border flex flex-[0_0_100px] items-center pl-[25px]">
				<ResourceTypeLabel value={resource.type} short size="xs" />
				<span
					className={cn(
						'flex items-center gap-1.5 w-full select-text truncate pl-2.5 text-left',
						{
							'line-through': resource.isCanceled,
						},
					)}
					title={resource.title}
				>
					{resource.title}
					<CommentButton
						comment={resource.comment ?? ''}
						projectId={projectId}
						resourceId={resource.id}
					/>
				</span>
			</div>
			<EstimateEditorResourceQuantity
				resourceId={resource.id}
				quantity={Number(resource.actualVolume.toFixed(2))}
				orderedQuantity={resource.orderedVolume}
				projectId={projectId}
			/>
			<EstimateEditorResourceUnitMeasure
				disabled={resource.orderIds && resource.orderIds.length > 0}
				resourceId={resource.id}
				unitMeasure={resource.unitMeasure}
				projectId={projectId}
			/>
			<EstimateEditorResourceUnitPrice
				resourceId={resource.id}
				unitPrice={resource.actualUnitPrice}
				unitPriceDifference={resource.actualUnitPriceDifference}
				projectId={projectId}
				hideRecalculateHint={resource.unitMeasure.id !== resource.unitMeasureId}
			/>
			<EstimateEditorResourceSupplier
				resourceId={resource.id}
				supplier={
					resource.supplier
						? { id: resource.supplier.id, title: resource.supplier.title }
						: undefined
				}
				projectId={projectId}
			/>
			<div className="box-border flex size-full flex-[0_0_100px] items-center pr-[52px] [&>span]:text-right">
				<span className="block w-full truncate">
					{formatPrice(Number(resource.actualAmount), {
						maximumFractionDigits: 2,
					})}
				</span>
			</div>

			<InfoButton resourceId={resource.id} />

			<Show
				when={
					!resource.isOverhead &&
					(resource.orderIds.length === 0 || !resource.orderIds)
				}
			>
				<CancelButton
					projectId={projectId}
					isCanceled={resource.isCanceled}
					resourceId={resource.id}
				/>
			</Show>
			<Show
				when={
					resource.isOverhead &&
					(user.isAdmin ||
						user.role === Role.Engineer ||
						user.role === Role.Estimator) &&
					(resource.orderIds.length === 0 || !resource.orderIds)
				}
			>
				<DeleteButton projectId={projectId} resourceId={resource.id} />
			</Show>
		</div>
	);
}

function InfoButton({ resourceId }: { resourceId: number }) {
	const isMobile = useMobile();
	return (
		<Can I="update" a="ProjectWork">
			<div
				className={cn(
					'z-100 absolute right-[26px] top-1/2 h-8 -translate-y-1/2 items-center justify-center group-hover:flex',
					{
						hidden: !isMobile,
					},
				)}
			>
				<Tooltip content="Информация" openDelay={0}>
					<Button
						size="s"
						type="button"
						view="flat-secondary"
						onClick={async (e) => {
							e.stopPropagation();
							await NiceModal.show(ProjectResourceDetailsModal, {
								resourceId,
							});
						}}
					>
						<Icon data={CircleInfo} size={14} />
					</Button>
				</Tooltip>
			</div>
		</Can>
	);
}
function CancelButton({
	projectId,
	resourceId,
	isCanceled,
}: { projectId: number; resourceId: number; isCanceled: boolean }) {
	const queryClient = useQueryClient();

	const { mutateAsync: updateResource, isPending: cancelingResource } =
		useUpdateProjectResource({
			mutation: {
				onSuccess: async () => {
					await queryClient.invalidateQueries({
						queryKey: getProjectStagesQueryKey(projectId),
					});
				},
			},
		});

	async function onCancel() {
		await updateResource({ id: resourceId, data: { isCanceled: !isCanceled } });
	}
	const isMobile = useMobile();
	return (
		<EstimateEditorResourceCancelButton
			className={cn(
				'z-100 absolute right-[6px] top-1/2 h-8 -translate-y-1/2 items-center justify-center group-hover:flex',
				{
					hidden: !isMobile,
				},
			)}
			loading={cancelingResource}
			isCanceled={isCanceled}
			onClick={onCancel}
		/>
	);
}
function DeleteButton({
	projectId,
	resourceId,
}: { projectId: number; resourceId: number }) {
	const queryClient = useQueryClient();

	const { mutateAsync: deleteResource, isPending: deletingResource } =
		useDeleteProjectResource({
			mutation: {
				onSuccess: async () => {
					await queryClient.invalidateQueries({
						queryKey: getProjectStagesQueryKey(projectId),
					});
				},
			},
		});

	async function onDelete() {
		await deleteResource({ id: resourceId });
	}
	const isMobile = useMobile();
	return (
		<EstimateEditorResourceDeleteButton
			className={cn(
				'z-100 absolute right-[6px] top-1/2  h-8 -translate-y-1/2 items-center justify-center group-hover:flex',
				{
					hidden: !isMobile,
				},
			)}
			loading={deletingResource}
			onClick={onDelete}
		/>
	);
}
function CommentButton({
	projectId,
	resourceId,
	comment,
}: { projectId: number; resourceId: number; comment: string }) {
	const isMobile = useMobile();
	return (
		<Can I="update" a="ProjectWork">
			<div
				className={cn(
					'z-100 h-8 items-center justify-center group-hover:flex',
					{
						hidden: !comment && !isMobile,
						flex: comment || isMobile,
					},
				)}
			>
				<Tooltip content="Примечание" openDelay={0}>
					<Button
						size="s"
						type="button"
						view={comment ? 'flat-action' : 'flat-secondary'}
						onClick={(e) => {
							e.stopPropagation();
							NiceModal.show(CommentProjectResourceModal, {
								comment,
								resourceId,
								projectId,
							});
						}}
					>
						<Icon data={Comment} size={14} />
					</Button>
				</Tooltip>
			</div>
		</Can>
	);
}
