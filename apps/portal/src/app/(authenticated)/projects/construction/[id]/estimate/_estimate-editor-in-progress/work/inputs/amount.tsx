import { DiffCol } from '@/components/ui/diff-col';
import { useOutsideClick } from '@gravity-ui/uikit';
import { getProjectStagesQueryKey } from '@manage-easy/sdk/hooks/projectsStages';
import { useUpdateProjectWork } from '@manage-easy/sdk/hooks/projectsWorks';
import { NumberInput } from '@manage-easy/ui';
import { formatPrice } from '@manage-easy/utils';
import { useDisclosure } from '@mantine/hooks';
import { useQueryClient } from '@tanstack/react-query';
import { type FormEvent, RefObject, useRef, useState } from 'react';

export function EstimateEditorWorkAmount({
	unitPrice,
	volume,
	actualResourcesAmount,
	workId,
	projectId,
	planAmount,
}: {
	unitPrice: number;
	volume: number;
	actualResourcesAmount: number;
	workId: number;
	projectId: number;
	planAmount: number;
}) {
	const [isOpen, { open, close }] = useDisclosure(false);

	if (isOpen) {
		return (
			<Input
				workId={workId}
				volume={volume}
				unitPrice={unitPrice}
				onClose={close}
				projectId={projectId}
				actualResourcesAmount={actualResourcesAmount}
			/>
		);
	}

	return (
		<div
			className="box-border flex size-full flex-[0_0_300px]  items-center pr-[52px] [&>span]:text-right cursor-pointer"
			onClick={open}
			onKeyDown={open}
		>
			<span className="flex w-full justify-end truncate text-right">
				<span>
					{formatPrice(Number(actualResourcesAmount), {
						maximumFractionDigits: 2,
					})}
				</span>
				<span>+</span>
				<DiffCol current={unitPrice * volume} base={planAmount}>
					{formatPrice(Number(unitPrice * volume), {
						maximumFractionDigits: 2,
					})}
				</DiffCol>
			</span>
		</div>
	);
}

function Input({
	actualResourcesAmount,
	volume: initialVolume,
	unitPrice: initialUnitPrice,
	projectId,
	workId,
	onClose,
}: {
	actualResourcesAmount: number;
	volume: number;
	unitPrice: number;
	projectId: number;
	workId: number;
	onClose: () => void;
}) {
	const ref = useRef<HTMLDivElement>(null);

	const [amount, setAmount] = useState(initialVolume * initialUnitPrice);

	const isDirty = initialVolume * initialUnitPrice !== amount;

	const queryClient = useQueryClient();
	const { mutateAsync: updateWork, isPending } = useUpdateProjectWork({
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
				data: { unitPrice: amount / initialVolume },
			});
		}
	}

	async function onSubmit(event: FormEvent) {
		event.preventDefault();
		await submitAction();
	}

	useOutsideClick({
		ref: ref as RefObject<HTMLDivElement>,
		handler: () => {
			void submitAction();
			onClose();
		},
	});

	return (
		<>
			<div
				ref={ref}
				className="box-border flex size-full flex-[0_0_300px] cursor-default items-center pr-[52px] [&>span]:text-right"
			>
				<span className="flex w-full items-center truncate">
					<span>
						{formatPrice(Number(actualResourcesAmount), {
							maximumFractionDigits: 2,
						})}
					</span>
					<span>+</span>
					<form onSubmit={onSubmit}>
						<NumberInput
							defaultValue={amount}
							onUpdate={(e) => setAmount(Number(e))}
							size="m"
							disabled={isPending}
							autoFocus
						/>
						<input className="hidden" type="submit" />
					</form>
				</span>
			</div>
		</>
	);
}
