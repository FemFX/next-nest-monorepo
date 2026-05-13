import { formatPrice } from '@manage-easy/utils';
import { memo } from 'react';
import { EstimateEditorStageDeleteButton } from './stage-delete-button';

export const EstimateEditorStageViewer = memo(
	({
		index,
		title,
		planAmount,
		actualAmount,
		stageId,
	}: {
		index: number;
		title: string;
		stageId: number;
		planAmount: number;
		actualAmount: number;
	}) => {
		return (
			<div className="text-[16px]! group relative grid h-10 cursor-pointer grid-cols-[minmax(180px,1fr)_150px_140px_150px_200px] justify-between px-[26px] py-0 pl-8 font-bold text-[rgba(0,0,0,0.8)] hover:bg-[#97B4FF]/25">
				<div className="size-full box-border flex flex-[0_0_100px] items-center pl-2.5">
					<span className="block w-full truncate">
						{index + 1}. {title}
					</span>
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
				<div className="box-border flex size-full flex-[0_0_100px] items-center pr-[52px] [&>span]:text-right">
					<span className="block w-full truncate">
						{formatPrice(planAmount, { maximumFractionDigits: 2 })}
					</span>
				</div>
				{/* <div className="box-border flex size-full flex-[0_0_200px] items-center pr-[52px] [&>span]:text-right">
					<span className="block w-full truncate">
						{formatPrice(actualAmount, { maximumFractionDigits: 2 })}
					</span>
				</div> */}
				<EstimateEditorStageDeleteButton
					id={stageId}
					className="z-100 absolute right-[12px] top-1/2 hidden h-10 -translate-y-1/2 items-center justify-center group-hover:flex"
					little
				/>
			</div>
		);
	},
);
