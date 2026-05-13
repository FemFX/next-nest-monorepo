import { useOutsideClick } from '@gravity-ui/uikit';
import { useGetProject } from '@manage-easy/sdk/hooks/projects';
import { getProjectStagesQueryKey } from '@manage-easy/sdk/hooks/projectsStages';
import { useUpdateProjectWork } from '@manage-easy/sdk/hooks/projectsWorks';
import { ProjectStatus } from '@manage-easy/sdk/types';
import { NumberInput, Show } from '@manage-easy/ui';
import { formatPrice } from '@manage-easy/utils';
import { useDisclosure } from '@mantine/hooks';
import { useQueryClient } from '@tanstack/react-query';
import { type FormEvent, RefObject, useRef, useState } from 'react';
import { EstimateEditorWorkPriceDifferenceButton } from './unit-price-difference-button';

export function EstimateEditorWorkUnitPrice({
	unitPrice,
	unitPriceDifference,
	workId,
	projectId,
	isUnitMeasureReferencesSame,
}: {
	unitPrice: number;
	workId: number;
	unitPriceDifference: number;
	projectId: number;
	isUnitMeasureReferencesSame: boolean;
}) {
	const { data: projectStatus } = useGetProject(projectId, {
		query: { select: (data) => data.status },
	});
	const [isOpen, { open, close }] = useDisclosure(false);

	if (isOpen) {
		return (
			<Input
				onClose={close}
				workId={workId}
				unitPrice={unitPrice}
				projectId={projectId}
			/>
		);
	}

	return (
		<div
			className="box-border flex size-full flex-[0_0_100px] cursor-pointer items-center pr-[22px] [&>span]:text-right"
			onClick={open}
			onKeyDown={open}
		>
			<span className="flex w-full items-center justify-end gap-1">
				{formatPrice(Number(unitPrice), { maximumFractionDigits: 2 })}

				<Show
					when={
						isUnitMeasureReferencesSame &&
						unitPriceDifference !== 0 &&
						projectStatus === ProjectStatus.Draft
					}
				>
					<EstimateEditorWorkPriceDifferenceButton
						id={workId}
						unitPrice={unitPrice}
						unitPriceDifference={unitPriceDifference}
						projectId={projectId}
					/>
				</Show>
			</span>
		</div>
	);
}

function Input({
	unitPrice: initialUnitPrice,
	projectId,
	workId,
	onClose,
}: {
	unitPrice: number;
	projectId: number;
	workId: number;
	onClose: () => void;
}) {
	const ref = useRef<HTMLDivElement>(null);

	const [unitPrice, setUnitPrice] = useState(initialUnitPrice);

	const isDirty = initialUnitPrice !== unitPrice;

	const queryClient = useQueryClient();
	const { mutateAsync: updateWork } = useUpdateProjectWork({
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
			await updateWork({
				id: workId,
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
