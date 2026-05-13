import { useOutsideClick } from '@gravity-ui/uikit';
import { useGetProject } from '@manage-easy/sdk/hooks/projects';
import { useUpdateProjectResource } from '@manage-easy/sdk/hooks/projectsResources';
import { getProjectStagesQueryKey } from '@manage-easy/sdk/hooks/projectsStages';
import { ProjectStatus } from '@manage-easy/sdk/types';
import { NumberInput } from '@manage-easy/ui';
import { formatPrice } from '@manage-easy/utils';
import { useDisclosure } from '@mantine/hooks';
import { useQueryClient } from '@tanstack/react-query';
import { type FormEvent, RefObject, useRef, useState } from 'react';
import { EstimateEditorResourcePriceDifferenceButton } from './unit-price-difference-button';

export function EstimateEditorResourceUnitPrice({
	unitPrice,
	unitPriceDifference,
	resourceId,
	projectId,
	hideRecalculateHint,
}: {
	unitPrice: number;
	resourceId: number;
	unitPriceDifference: number;
	projectId: number;
	hideRecalculateHint?: boolean;
}) {
	const { data: projectStatus } = useGetProject(projectId, {
		query: { select: (data) => data.status },
	});
	const [isOpen, { open, close }] = useDisclosure(false);

	if (isOpen) {
		return (
			<Input
				onClose={close}
				resourceId={resourceId}
				unitPrice={unitPrice}
				projectId={projectId}
			/>
		);
	}

	return (
		<div
			className="box-border flex size-full flex-[0_0_100px] items-center pr-[22px] [&>span]:text-right"
			onClick={open}
			onKeyDown={open}
		>
			<span className="flex w-full items-center justify-end gap-1">
				{formatPrice(Number(unitPrice), { maximumFractionDigits: 2 })}
				{!hideRecalculateHint &&
					unitPriceDifference !== 0 &&
					projectStatus === ProjectStatus.Draft && (
						<EstimateEditorResourcePriceDifferenceButton
							resourceId={resourceId}
							unitPrice={unitPrice}
							unitPriceDifference={unitPriceDifference}
							projectId={projectId}
						/>
					)}
			</span>
		</div>
	);
}

function Input({
	unitPrice: initialUnitPrice,
	projectId,
	resourceId,
	onClose,
}: {
	unitPrice: number;
	projectId: number;
	resourceId: number;
	onClose: () => void;
}) {
	const ref = useRef<HTMLDivElement>(null);

	const [unitPrice, setUnitPrice] = useState(initialUnitPrice);

	const isDirty = initialUnitPrice !== unitPrice;

	const queryClient = useQueryClient();
	const { mutateAsync: updateResource } = useUpdateProjectResource({
		mutation: {
			onSuccess: async () => {
				await queryClient.invalidateQueries({
					queryKey: getProjectStagesQueryKey(projectId),
				});
			},
		},
	});

	async function submitAction() {
		if (isDirty) {
			await updateResource({
				id: resourceId,
				data: { unitPrice: unitPrice },
			});
		}
	}

	async function onSubmit(event: FormEvent) {
		event.preventDefault();
		await submitAction().then(() => {
			onClose();
		});
	}

	useOutsideClick({
		ref: ref as RefObject<HTMLDivElement>,
		handler: () => {
			void submitAction();
			onClose();
		},
	});

	return (
		<div
			ref={ref}
			className="box-border flex size-full flex-[0_0_100px] items-center pr-[22px] [&>span]:text-right"
		>
			<form onSubmit={onSubmit}>
				<NumberInput
					defaultValue={unitPrice}
					onUpdate={(e) => setUnitPrice(Number(e))}
					size="m"
					priceFormat
					autoFocus
				/>
				<input className="hidden" type="submit" />
			</form>
		</div>
	);
}
