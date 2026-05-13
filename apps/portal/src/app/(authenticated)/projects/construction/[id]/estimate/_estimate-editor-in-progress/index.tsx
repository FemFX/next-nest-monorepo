import { DiffCol } from '@/components/ui/diff-col';
import { ClipboardButton } from '@gravity-ui/uikit';
import type { ProjectStageEntity } from '@manage-easy/sdk/types';
import { formatPrice } from '@manage-easy/utils';
import { memo } from 'react';
import { EstimateEditorStagesList } from './stage-list';

const MemoEstimateEditorStagesList = memo(EstimateEditorStagesList);

export function EstimateEditorInProgress({
	stages,
	estimatePrice,
	planEstimatePrice,
	paidEstimatePrice,
	projectId,
}: {
	stages: ProjectStageEntity[];
	estimatePrice: number;
	paidEstimatePrice: number;
	planEstimatePrice: number;
	projectId: number;
}) {
	const titleTooltip = `${estimatePrice > planEstimatePrice ? `Превышение на ${formatPrice(estimatePrice - planEstimatePrice, { maximumFractionDigits: 2 })} рублей` : `Уменьшение на ${formatPrice(planEstimatePrice - estimatePrice, { maximumFractionDigits: 2 })} рублей`}`;
	const tooltipDescription = (
		<div>
			<p>
				- План: {formatPrice(planEstimatePrice, { maximumFractionDigits: 2 })}
			</p>
			<p>- Факт: {formatPrice(estimatePrice, { maximumFractionDigits: 2 })}</p>
			<p>
				- Исполнено:
				{formatPrice(paidEstimatePrice, { maximumFractionDigits: 2 })}
			</p>
		</div>
	);
	return (
		<>
			<MemoEstimateEditorStagesList projectId={projectId} stages={stages} />

			<div className="sticky bottom-0 mt-auto flex items-center border-t border-black/10 bg-white px-[26px] py-[16px] text-[16px] font-bold leading-[21px] text-black/75">
				Итого:&nbsp;
				{formatPrice(paidEstimatePrice, { maximumFractionDigits: 2 })} /&nbsp;
				<DiffCol
					titleTooltip={titleTooltip}
					tooltipDescription={tooltipDescription}
					base={planEstimatePrice}
					current={estimatePrice}
				>
					<div className="text-[16px] font-bold">
						{formatPrice(estimatePrice, { maximumFractionDigits: 2 })}
					</div>
				</DiffCol>
				&nbsp;
				<div className="ml-2">
					<ClipboardButton text={estimatePrice.toFixed(2)} />
				</div>
			</div>
		</>
	);
}
