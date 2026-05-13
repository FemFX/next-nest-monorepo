import { HelpMark } from '@/components/ui/help-mark';
import {
	ChevronsCollapseUpRight,
	ChevronsExpandUpRight,
} from '@gravity-ui/icons';
import { Button, Icon, Tooltip } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import { Show } from '@manage-easy/gravity-ui-extended';
import { useGetProject } from '@manage-easy/sdk/hooks/projects';
import { type ProjectStageEntity, ProjectStatus } from '@manage-easy/sdk/types';
import { useFullscreen } from '@mantine/hooks';
import { ReactNode } from 'react';
import { EstimateEditor } from './_estimate-editor';
import { EstimateEditorInProgress } from './_estimate-editor-in-progress';

export function StepperWrapper({
	stages,
	paidEstimatePrice,
	planEstimatePrice,
	estimatePrice,
	projectId,
}: {
	stages: ProjectStageEntity[];
	paidEstimatePrice: number;
	planEstimatePrice: number;
	estimatePrice: number;
	projectId: number;
}) {
	const { data: status } = useGetProject(projectId, {
		query: {
			select: (data) => data.status,
		},
	});
	return (
		<StepperFullscreenWrapper status={status}>
			<Show when={status === ProjectStatus.Draft}>
				<EstimateEditor
					stages={stages}
					estimatePrice={estimatePrice}
					projectId={projectId}
				/>
			</Show>
			<Show when={status !== ProjectStatus.Draft}>
				<EstimateEditorInProgress
					stages={stages}
					estimatePrice={estimatePrice}
					paidEstimatePrice={paidEstimatePrice}
					planEstimatePrice={planEstimatePrice}
					projectId={projectId}
				/>
			</Show>
		</StepperFullscreenWrapper>
	);
}

function StepperFullscreenWrapper({
	children,
	status,
}: {
	children: ReactNode;
	status?: ProjectStatus;
}) {
	const { ref, toggle, fullscreen } = useFullscreen();

	return (
		<div
			ref={ref}
			className={cn(
				'flex h-full flex-col gap-[24px]   bg-white px-[14px] pt-[10px] pb-0',
				{ 'rounded-[12px]': !fullscreen },
			)}
		>
			<div className="flex h-full flex-col">
				<div className="flex h-full flex-col">
					<div className="relative flex h-full shrink-0 flex-col">
						<div
							className={cn(
								'sticky top-0 z-10 grid shrink-0 grid-cols- justify-between border-b border-[#97B4FF]/50 bg-white px-[26px] py-[16px] text-[13px] font-semibold leading-[14px] text-black/75 ',
								{
									'grid-cols-[minmax(350px,1fr)_150px_140px_150px_200px_350px]':
										status !== ProjectStatus.Draft,
									'grid-cols-[minmax(450px,1fr)_150px_140px_150px_200px]':
										status === ProjectStatus.Draft,
								},
							)}
						>
							{/* <div className="sticky top-0 z-10 grid grid-cols-[minmax(180px,1fr)_150px_140px_150px_200px_180px] justify-between rounded-[8px] border border-[#97B4FF]/50 bg-white px-[26px] py-[16px] text-[13px] font-semibold leading-[14px] text-black/75"> */}
							<div className="size-full relative box-border flex flex-[0_0_100px] content-center items-center gap-3 pl-2.5 pr-[22px]">
								<Tooltip
									content={fullscreen ? 'Свернуть' : 'Развернуть'}
									openDelay={0}
								>
									<Button size="xs" view="outlined" onClick={toggle}>
										<Icon
											size={12}
											data={
												fullscreen
													? ChevronsCollapseUpRight
													: ChevronsExpandUpRight
											}
										/>
									</Button>
								</Tooltip>

								<div>Этапы и работы</div>
								<HelpMark>
									Чтобы обновить какое-либо поле, кликните на него,
									отредактируйте, затем нажмите Enter или на пустую область
									экрана. Это действие сохранит введённые данные и закроет
									форму.
								</HelpMark>
							</div>
							<div className="relative box-border flex size-full flex-[0_0_100px] content-center items-center justify-end pr-[22px] text-right [&>span]:text-right gap-3">
								Стоимость работ
							</div>
							<div className="relative box-border flex size-full flex-[0_0_100px] content-center items-center justify-start pl-5 pr-[22px] text-left [&>span]:text-left">
								Стоимость материалов
							</div>
							<div className="relative box-border flex size-full flex-[0_0_100px] content-center items-center justify-end pr-[22px] text-right [&>span]:text-right">
								Прочие расходы
							</div>
							<div
								className={cn(
									'relative box-border flex size-full  content-center items-center justify-end text-right [&>span]:text-right flex-[0_0_100px]',
									{
										'pr-[52px]': status === ProjectStatus.Draft,
									},
								)}
							>
								План стоимость
								{/* {status === ProjectStatus.Draft ? 'Контрагент' : ''} */}
							</div>
							{status !== ProjectStatus.Draft && (
								<div
									className={cn(
										'relative box-border flex size-full  content-center items-center justify-end pr-[52px] text-right [&>span]:text-right flex-[0_0_100px]',
									)}
								>
									Факт стоимость
								</div>
							)}
						</div>
						{children}
					</div>
				</div>
			</div>
		</div>
	);
}
