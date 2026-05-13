import {
	projectWorkStatusIconMapper,
	projectWorkStatusThemeMapper,
} from '@/app-configuration/mappers/project-work-status';
import { DiffCol } from '@/components/ui/diff-col';
import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { CircleQuestion } from '@gravity-ui/icons';
import { Icon, Label, Text, useMobile } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import { Show } from '@manage-easy/gravity-ui-extended';
import { ProjectStageEntity, ProjectWorkStatus } from '@manage-easy/sdk/types';
import { formatPrice } from '@manage-easy/utils';
import { memo } from 'react';
import { EstimateEditorStageCancelButton } from './stage-cancel-button';
import { EstimateEditorStageDeleteButton } from './stage-delete-button';

const ProjectStageCashFlowsModal = dynamicComponent(
	() =>
		import('../modals/cash-flows-modal').then(
			(e) => e.ProjectStageCashFlowsModal,
		),
	{ ssr: false },
);

export const EstimateEditorStageViewer = memo(
	({
		index,
		title,
		planAmount,
		actualAmount,
		paidAmount,
		stageId,
		status,
		stage,
	}: {
		index: number;
		title: string;
		stageId: number;
		planAmount: number;
		actualAmount: number;
		paidAmount: number;
		status: ProjectWorkStatus;
		stage: ProjectStageEntity;
	}) => {
		const isMobile = useMobile();
		const titleTooltip = `${actualAmount > planAmount ? `Превышение на ${formatPrice(actualAmount - planAmount, { maximumFractionDigits: 2 })} рублей` : `Уменьшение на ${formatPrice(planAmount - actualAmount, { maximumFractionDigits: 2 })} рублей`}`;
		const tooltipDescription = (
			<div>
				<p> - План: {formatPrice(planAmount, { maximumFractionDigits: 2 })}</p>
				<p>- Факт: {formatPrice(actualAmount, { maximumFractionDigits: 2 })}</p>
				<p>
					- Исполнено: {formatPrice(paidAmount, { maximumFractionDigits: 2 })}
				</p>
			</div>
		);
		return (
			<div
				className={cn(
					'text-[16px]! group relative grid h-10 cursor-pointer grid-cols-[minmax(180px,1fr)_150px_140px_150px_200px_350px] justify-between px-[26px] py-0 pl-8 font-bold text-[rgba(0,0,0,0.8)] hover:bg-[#97B4FF]/25',
					{
						'opacity-70': stage.isCanceled,
					},
				)}
			>
				<div className="size-full box-border flex flex-[0_0_100px] items-center">
					{index + 1}.
					<Label
						icon={projectWorkStatusIconMapper[status]}
						size="m"
						theme={projectWorkStatusThemeMapper[status]}
						className={cn('block w-full truncate', {
							'line-through!': stage.isCanceled,
						})}
					>
						{title}
					</Label>
				</div>
				<div className="box-border flex size-full flex-[0_0_100px] items-center pr-[22px] [&>span]:text-right">
					<span className="block w-full truncate" />
				</div>
				<div className="box-border flex size-full flex-[0_0_200px] items-center justify-start pl-5 pr-[22px] text-left [&>div]:mt-0 [&>span]:text-right">
					<span className="block w-full truncate" />
				</div>
				<div className="box-border flex size-full flex-[0_0_100px] items-center pr-[22px] [&>span]:text-right">
					<span className="block w-full truncate" />
				</div>
				<div className="box-border flex size-full flex-[0_0_200px] items-center  [&>span]:text-right">
					<span className="block w-full truncate">
						<Text variant="body-2" className="font-medium!">
							{formatPrice(planAmount, { maximumFractionDigits: 2 })}
						</Text>
					</span>
				</div>
				<div className="box-border flex size-full flex-[0_0_350px] items-center pr-[22px] [&>span]:text-right gap-2">
					<span className="flex w-full justify-end truncate">
						<Text variant="body-1" className="font-medium!">
							{formatPrice(paidAmount, { maximumFractionDigits: 2 })}
						</Text>
						/
						<DiffCol
							titleTooltip={titleTooltip}
							tooltipDescription={tooltipDescription}
							base={planAmount}
							current={actualAmount}
						>
							{formatPrice(actualAmount, { maximumFractionDigits: 2 })}
						</DiffCol>
					</span>
					<button
						onClick={() =>
							NiceModal.show(ProjectStageCashFlowsModal, {
								projectStageId: stage.id,
							})
						}
						type="button"
					>
						<Icon
							className="g-help-mark cursor-pointer! text-gray-400"
							data={CircleQuestion}
						/>
					</button>
				</div>
				<Show
					when={
						!stage.isOverhead &&
						stage.works.every(
							(work) =>
								(work.workActIds?.length === 0 || !work.workActIds) &&
								work.resources.every(
									(resource) =>
										!resource.orderIds || resource.orderIds.length === 0,
								),
						)
					}
				>
					<EstimateEditorStageCancelButton
						id={stageId}
						isCanceled={stage.isCanceled}
						className={cn(
							'z-100 absolute right-[6px] top-1/2  h-10 -translate-y-1/2 items-center justify-center group-hover:flex',
							{
								hidden: !isMobile,
							},
						)}
						little
					/>
				</Show>
				<Show
					when={
						stage.isOverhead &&
						stage.works.every(
							(work) =>
								(work.workActIds?.length === 0 || !work.workActIds) &&
								work.resources.every(
									(resource) =>
										!resource.orderIds || resource.orderIds.length === 0,
								),
						)
					}
				>
					<EstimateEditorStageDeleteButton
						id={stageId}
						className={cn(
							'z-100 absolute right-[6px] top-1/2  h-10 -translate-y-1/2 items-center justify-center group-hover:flex',
							{
								hidden: !isMobile,
							},
						)}
						little
					/>
				</Show>
			</div>
		);
	},
);
