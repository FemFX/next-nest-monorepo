import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import { CircleRuble } from '@gravity-ui/icons';
import { ActionTooltip, Button, Icon } from '@gravity-ui/uikit';
import { formatPrice } from '@manage-easy/utils';

const WorkPriceDifferenceDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/diff-work-price').then(
		(e) => e.DiffWorkPriceDialog,
	),
);

export function EstimateEditorWorkPriceDifferenceButton({
	unitPriceDifference,
	unitPrice,
	id,
	projectId,
}: {
	unitPriceDifference: number;
	unitPrice: number;
	id: number;
	projectId: number;
}) {
	return (
		<ActionTooltip
			title="Стоимость в справочнике"
			description={
				<>
					Цена в справочнике {unitPriceDifference < 0 ? 'больше' : 'меньше'}
					&nbsp;на&nbsp;
					<span className="font-bold">
						{formatPrice(Math.abs(unitPriceDifference))}
					</span>
					<br />
					Нажмите, чтобы актуализировать цену
				</>
			}
			openDelay={0}
		>
			<Button
				size="xs"
				view="flat"
				onClick={async (e) => {
					e.stopPropagation();
					await NiceModal.show(WorkPriceDifferenceDialog, {
						workId: id,
						newPrice: unitPrice - unitPriceDifference,
						projectId,
					});
				}}
				type="button"
			>
				<Icon
					data={CircleRuble}
					className="text-(--g-color-text-utility-heavy)!"
				/>
			</Button>
		</ActionTooltip>
	);
}
