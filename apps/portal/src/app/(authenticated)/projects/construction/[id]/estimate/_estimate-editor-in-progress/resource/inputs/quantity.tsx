import { ActionTooltip, useOutsideClick } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import { useUpdateProjectResource } from '@manage-easy/sdk/hooks/projectsResources';
import { getProjectStagesQueryKey } from '@manage-easy/sdk/hooks/projectsStages';
import { NumberInput } from '@manage-easy/ui';
import { useDisclosure } from '@mantine/hooks';
import { useQueryClient } from '@tanstack/react-query';
import { type FormEvent, RefObject, useRef, useState } from 'react';

export function EstimateEditorResourceQuantity({
	quantity,
	resourceId,
	projectId,
	orderedQuantity,
}: {
	quantity: number;
	resourceId: number;
	projectId: number;
	orderedQuantity: number;
}) {
	const [isOpen, { open, close }] = useDisclosure(false);

	if (isOpen) {
		return (
			<Input
				resourceId={resourceId}
				initialQuantity={quantity}
				initialOrderedQuantity={orderedQuantity}
				onClose={close}
				projectId={projectId}
			/>
		);
	}

	return (
		<div
			onClick={open}
			onKeyDown={open}
			className="box-border cursor-pointer flex size-full flex-[0_0_100px] items-center pr-[22px] [&>span]:text-right"
		>
			<ActionTooltip
				title="Объем ресурса"
				description={
					<>
						<div>Всего - {Number(quantity).toFixed(2)}</div>
						<div>Заказано - {Number(orderedQuantity).toFixed(2)}</div>
					</>
				}
			>
				<span
					className={cn('block w-full truncate', {
						// 'text-green-400':
						// 	Number(quantity).toFixed(2) ===
						// 	Number(deliveredQuantity).toFixed(2),
					})}
				>
					{Number(quantity).toFixed(2)} / {Number(orderedQuantity).toFixed(2)}
				</span>
			</ActionTooltip>
		</div>
	);
}

function Input({
	initialQuantity,
	initialOrderedQuantity,
	resourceId,
	projectId,
	onClose,
}: {
	initialQuantity: number;
	initialOrderedQuantity: number;
	resourceId: number;
	projectId: number;
	onClose: () => void;
}) {
	const ref = useRef<HTMLDivElement>(null);
	const [quantity, setQuantity] = useState(initialQuantity);
	const [orderedQuantity, setOrderedQuantity] = useState(
		initialOrderedQuantity,
	);

	const isDirty =
		quantity !== initialQuantity || orderedQuantity !== initialOrderedQuantity;

	const queryClient = useQueryClient();
	const { mutateAsync: updateResource, isPending } = useUpdateProjectResource({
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
				data: {
					volume: quantity,
					orderedVolume: orderedQuantity,
				},
			});
		}
	}

	async function onSubmit(event: FormEvent) {
		event.preventDefault();
		await submitAction();
		onClose();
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
			className="box-border flex size-full flex-[0_0_100px] items-center gap-1 px-[4px]! pr-[22px] [&>span]:text-right"
		>
			<form onSubmit={onSubmit} className="flex items-center gap-1">
				<NumberInput
					defaultValue={quantity}
					onUpdate={(val) => setQuantity(Number(val))}
					size="m"
					disabled={isPending}
					autoFocus
				/>
				/
				<NumberInput
					defaultValue={orderedQuantity}
					onUpdate={(val) => setOrderedQuantity(Number(val))}
					size="m"
					disabled={isPending}
				/>
				<input className="hidden" type="submit" />
			</form>
		</div>
	);
}
