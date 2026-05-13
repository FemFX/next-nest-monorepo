import { Button, Icon, Label, Tooltip, useMobile } from '@gravity-ui/uikit';

import {
	projectWorkStatusIconMapper,
	projectWorkStatusThemeMapper,
} from '@/app-configuration/mappers/project-work-status';
import { useUser } from '@/components/providers/session.provider';
import { DiffCol } from '@/components/ui/diff-col';
import Can from '@/lib/casl/components/can';
import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { CircleInfo, Comment } from '@gravity-ui/icons';
import { cn } from '@manage-easy/cn';
import { Show } from '@manage-easy/gravity-ui-extended';
import { getProjectStagesQueryKey } from '@manage-easy/sdk/hooks/projectsStages';
import {
	useDeleteProjectWork,
	useUpdateProjectWork,
} from '@manage-easy/sdk/hooks/projectsWorks';
import {
	type CounterpartyEntity,
	type ProjectWorkEntity,
	Role,
} from '@manage-easy/sdk/types';
import { formatPrice } from '@manage-easy/utils';
import { useQueryClient } from '@tanstack/react-query';
import { memo } from 'react';
import { EstimateEditorWorkMaterialPrice } from './inputs/material-price';
import { EstimateEditorWorkOtherExpenses } from './inputs/other-expenses';
import { EstimateEditorWorkPrice } from './inputs/work-price';
import { EstimateEditorWorkCancelButton } from './work-cancel-button';
import { EstimateEditorWorkDeleteButton } from './work-delete-button';

const CommentProjectWorkModal = dynamicComponent(() =>
	import('@/app-configuration/modals/comment-project-work').then(
		(e) => e.CommentProjectWorkModal,
	),
);

const ProjectWorkDetailsModal = dynamicComponent(() =>
	import('@/app-configuration/modals/project-work-details').then(
		(e) => e.ProjectWorkDetailsModal,
	),
);

export const EstimateEditorWorkHeader = memo(
	({
		isOpen,
		stageIndex,
		workIndex,
		onArrowClick,
		work,
		projectId,
	}: {
		onArrowClick: () => void;
		isOpen: boolean;
		work: ProjectWorkEntity & {
			subcontractors: Pick<CounterpartyEntity, 'id' | 'title'>[];
		};
		stageIndex: number;
		workIndex: number;
		projectId: number;
	}) => {
		const user = useUser();
		const planAmount =
			work.planWorkPrice + work.planMaterialPrice + work.planOtherExpenses;
		const factAmount =
			work.actualWorkPrice +
			work.actualMaterialPrice +
			work.actualOtherExpenses;
		return (
			<div
				className={cn(
					'group relative grid h-10 cursor-default grid-cols-[minmax(180px,1fr)_150px_140px_150px_200px_350px] justify-between px-[26px] py-0 text-sm leading-4 text-[rgba(0,0,0,0.8)] hover:bg-[#97B4FF]/10',
					{
						'opacity-70': work.isCanceled,
					},
				)}
			>
				<div
					className="size-full box-border flex flex-[0_0_100px] cursor-pointer items-center"
					onClick={onArrowClick}
					onKeyDown={onArrowClick}
				>
					{/* <Tooltip
						placement="left"
						closeDelay={0}
						content={isOpen ? 'Закрыть' : 'Открыть'}
						openDelay={0}
					>
						<Button
							className="h-[32px]! flex items-center justify-center"
							size="s"
							type="button"
							view="flat-secondary"
						>
							<ArrowToggle direction={isOpen ? 'bottom' : 'right'} />
						</Button>
					</Tooltip> */}
					<div className="flex w-full select-text items-center truncate pl-2.5 text-left">
						{stageIndex + 1}.{workIndex + 1}
						<Label
							icon={projectWorkStatusIconMapper[work.status]}
							size="m"
							theme={projectWorkStatusThemeMapper[work.status]}
							title={work.title}
							className={cn({
								'line-through!': work.isCanceled,
							})}
						>
							{work.title}
						</Label>
						<CommentButton
							comment={work.comment ?? ''}
							projectId={projectId}
							workId={work.id}
						/>
					</div>
				</div>
				{/* <EstimateEditorWorkQuantity
					workId={work.id}
					projectId={projectId}
					quantity={Number(work.actualVolume.toFixed(2))}
				/>
				<EstimateEditorWorkUnitMeasure
					disabled={work.workActIds && work.workActIds.length > 0}
					unitMeasure={work.unitMeasure}
					workId={work.id}
					projectId={projectId}
				/> */}
				<EstimateEditorWorkPrice
					workId={work.id}
					projectId={projectId}
					actualWorkPrice={work.actualWorkPrice}
					planWorkPrice={work.planWorkPrice}
				/>
				<EstimateEditorWorkMaterialPrice
					materialPrice={work.actualMaterialPrice}
					planMaterialPrice={work.planMaterialPrice}
					workId={work.id}
					projectId={projectId}
				/>
				<EstimateEditorWorkOtherExpenses
					otherExpenses={work.actualOtherExpenses}
					planOtherExpenses={work.planOtherExpenses}
					workId={work.id}
					projectId={projectId}
				/>

				<div className="box-border flex size-full flex-[0_0_100px] items-center [&>span]:text-right">
					<span className="flex w-full items-center justify-end gap-1">
						{formatPrice(Number(planAmount), {
							maximumFractionDigits: 2,
						})}
					</span>
				</div>
				<div className="box-border flex size-full flex-[0_0_100px] items-center pr-[52px] [&>span]:text-right">
					<span className="flex w-full items-center justify-end gap-1">
						<DiffCol current={factAmount} base={planAmount}>
							{formatPrice(Number(factAmount), { maximumFractionDigits: 2 })}
						</DiffCol>
					</span>
				</div>

				{/* <EstimateEditorWorkUnitPrice
					unitPrice={work.actualUnitPrice}
					workId={work.id}
					unitPriceDifference={work.actualUnitPriceDifference}
					projectId={projectId}
					isUnitMeasureReferencesSame={
						work.unitMeasure.id === work.referencesUnitMeasureId
					}
				/> */}
				{/* <EstimateEditorWorkSubcontractors
					workId={work.id}
					subcontractors={work.subcontractors}
					projectId={projectId}
				/> */}
				{/* <div />
				<EstimateEditorWorkAmount
					workId={work.id}
					actualResourcesAmount={work.actualResourcesAmount}
					volume={work.actualVolume}
					unitPrice={work.actualUnitPrice}
					projectId={projectId}
					planAmount={work.planAmount}
				/> */}
				{/* <div className="box-border flex size-full flex-[0_0_100px] cursor-default items-center pr-[52px] [&>span]:text-right">
					<span className="block w-full truncate">
						{formatPrice(Number(work.actualAmount), {
							maximumFractionDigits: 2,
						})}
					</span>
				</div> */}
				<InfoButton workId={work.id} projectId={projectId} />

				<Show
					when={
						!work.isOverhead &&
						(work.workActIds.length === 0 || !work.workActIds) &&
						work.resources.every(
							(resource) =>
								!resource.orderIds || resource.orderIds.length === 0,
						)
					}
				>
					<CancelButton
						projectId={projectId}
						isCanceled={work.isCanceled}
						workId={work.id}
					/>
				</Show>
				<Show
					when={
						work.isOverhead &&
						(user.isAdmin ||
							user.role === Role.Engineer ||
							user.role === Role.Estimator) &&
						(work.workActIds.length === 0 || !work.workActIds) &&
						work.resources.every(
							(resource) =>
								!resource.orderIds || resource.orderIds.length === 0,
						)
					}
				>
					<DeleteButton projectId={projectId} workId={work.id} />
				</Show>
			</div>
		);
	},
);

function CancelButton({
	projectId,
	workId,
	isCanceled,
}: { projectId: number; workId: number; isCanceled: boolean }) {
	const queryClient = useQueryClient();
	const { mutateAsync: updateWork, isPending: cancelingWork } =
		useUpdateProjectWork({
			mutation: {
				onSuccess: async () => {
					await queryClient.invalidateQueries({
						queryKey: getProjectStagesQueryKey(projectId),
					});
				},
			},
		});
	const isMobile = useMobile();
	return (
		<EstimateEditorWorkCancelButton
			className={cn(
				'z-100 absolute right-[6px] top-1/2 h-8 -translate-y-1/2 items-center justify-center group-hover:flex',
				{
					hidden: !isMobile,
				},
			)}
			loading={cancelingWork}
			isCanceled={isCanceled}
			onClick={() =>
				updateWork({ id: workId, data: { isCanceled: !isCanceled } })
			}
		/>
	);
}
function DeleteButton({
	projectId,
	workId,
}: { projectId: number; workId: number }) {
	const queryClient = useQueryClient();
	const { mutateAsync: deleteWork, isPending: deletingWork } =
		useDeleteProjectWork({
			mutation: {
				onSuccess: async () => {
					await queryClient.invalidateQueries({
						queryKey: getProjectStagesQueryKey(projectId),
					});
				},
			},
		});
	const isMobile = useMobile();
	return (
		<EstimateEditorWorkDeleteButton
			className={cn(
				'z-100 absolute right-[6px] top-1/2 h-8 -translate-y-1/2 items-center justify-center group-hover:flex',
				{
					hidden: !isMobile,
				},
			)}
			loading={deletingWork}
			onClick={() => deleteWork({ id: workId })}
		/>
	);
}

function InfoButton({
	workId,
	projectId,
}: { workId: number; projectId: number }) {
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
						onClick={(e) => {
							e.stopPropagation();
							NiceModal.show(ProjectWorkDetailsModal, {
								workId,
								projectId,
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
function CommentButton({
	projectId,
	workId,
	comment,
}: { projectId: number; workId: number; comment: string }) {
	const isMobile = useMobile();
	return (
		<Can I="update" a="ProjectWork">
			<div
				className={cn(
					'z-100  h-8 items-center justify-center group-hover:flex',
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
							NiceModal.show(CommentProjectWorkModal, {
								comment,
								workId,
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
