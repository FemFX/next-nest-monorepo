import { ClipboardButton } from '@gravity-ui/uikit';
import type { ProjectStageEntity } from '@manage-easy/sdk/types';
import { formatPrice } from '@manage-easy/utils';
import { memo } from 'react';
import { EstimateEditorStagesList } from './stage-list';

const MemoEstimateEditorStagesList = memo(EstimateEditorStagesList);

export function EstimateEditor({
	stages,
	estimatePrice,
	projectId,
}: {
	stages: ProjectStageEntity[];
	estimatePrice: number;
	projectId: number;
}) {
	return (
		<>
			<MemoEstimateEditorStagesList projectId={projectId} stages={stages} />

			<div className="sticky bottom-0 mt-auto flex items-center border-t border-black/10 bg-white px-[26px] py-[16px] text-[16px] font-bold leading-[21px] text-black/75">
				Итого:&nbsp;
				{formatPrice(estimatePrice, { maximumFractionDigits: 2 })}
				<div className="ml-2">
					<ClipboardButton text={estimatePrice.toFixed(2)} />
				</div>
			</div>
		</>
	);
}
