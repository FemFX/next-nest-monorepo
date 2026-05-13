import { useUser } from '@/components/providers/session.provider';
import Can from '@/lib/casl/components/can';
import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { Comment } from '@gravity-ui/icons';
import { Button, Icon, Tooltip } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import { Show } from '@manage-easy/gravity-ui-extended';
import { getProjectStagesQueryKey } from '@manage-easy/sdk/hooks/projectsStages';
import { useDeleteProjectWork } from '@manage-easy/sdk/hooks/projectsWorks';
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
import { EstimateEditorWorkDeleteButton } from './work-delete-button';

const CommentProjectWorkModal = dynamicComponent(
	() =>
		import('@/app-configuration/modals/comment-project-work').then(
			(e) => e.CommentProjectWorkModal,
		),
	{ ssr: false },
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
			<div className="group relative grid h-10 cursor-default grid-cols-[minmax(180px,1fr)_150px_140px_150px_200px] justify-between px-[26px] py-0 text-sm leading-4 text-[rgba(0,0,0,0.8)] hover:bg-[#97B4FF]/10">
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
					<div className="flex w-full items-center gap-1.5 truncate pl-2.5 text-left">
						<span title={work.title}>
							{stageIndex + 1}.{workIndex + 1} {work.title}
						</span>
						<CommentButton
							comment={work.comment ?? ''}
							projectId={projectId}
							workId={work.id}
						/>
					</div>
				</div>
				<EstimateEditorWorkPrice
					workId={work.id}
					projectId={projectId}
					workPrice={work.planWorkPrice}
				/>
				<EstimateEditorWorkMaterialPrice
					materialPrice={work.planMaterialPrice}
					workId={work.id}
					projectId={projectId}
				/>
				<EstimateEditorWorkOtherExpenses
					otherExpenses={work.planOtherExpenses}
					workId={work.id}
					projectId={projectId}
				/>
				{/* <EstimateEditorWorkQuantity
					workId={work.id}
					projectId={projectId}
					quantity={work.planVolume}
				/>
				<EstimateEditorWorkUnitMeasure
					unitMeasure={work.unitMeasure}
					workId={work.id}
					projectId={projectId}
				/>

				<EstimateEditorWorkUnitPrice
					unitPrice={work.planUnitPrice}
					workId={work.id}
					unitPriceDifference={work.planUnitPriceDifference}
					projectId={projectId}
					isUnitMeasureReferencesSame={
						work.unitMeasure.id === work.referencesUnitMeasureId
					}
				/>
				<EstimateEditorWorkSubcontractors
					workId={work.id}
					subcontractors={work.subcontractors}
					projectId={projectId}
				/> */}
				<div className="box-border flex size-full flex-[0_0_100px] cursor-default items-center pr-[52px] [&>span]:text-right">
					<span className="block w-full truncate">
						{formatPrice(Number(planAmount), { maximumFractionDigits: 2 })}
					</span>
				</div>
				{/* <div className="box-border flex size-full flex-[0_0_100px] cursor-default items-center pr-[52px] [&>span]:text-right">
					<span className="block w-full truncate">
						{formatPrice(Number(factAmount), { maximumFractionDigits: 2 })}
					</span>
				</div> */}
				<Show
					when={
						user.isAdmin ||
						user.role === Role.Engineer ||
						user.role === Role.Estimator
					}
				>
					<DeleteButton projectId={projectId} workId={work.id} />
				</Show>
			</div>
		);
	},
);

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

	return (
		<EstimateEditorWorkDeleteButton
			className="z-100 absolute right-[12px] top-1/2 hidden h-8 -translate-y-1/2 items-center justify-center group-hover:flex"
			loading={deletingWork}
			onClick={() => deleteWork({ id: workId })}
		/>
	);
}
function CommentButton({
	projectId,
	workId,
	comment,
}: { projectId: number; workId: number; comment: string }) {
	return (
		<Can I="update" a="ProjectWork">
			<div
				className={cn(
					'z-100  h-8 items-center justify-center group-hover:flex',
					{
						hidden: !comment,
						flex: comment,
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
