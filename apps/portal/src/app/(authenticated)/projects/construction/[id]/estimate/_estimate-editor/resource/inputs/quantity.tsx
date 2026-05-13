import { useOutsideClick } from '@gravity-ui/uikit';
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
}: { quantity: number; resourceId: number; projectId: number }) {
	const [isOpen, { open, close }] = useDisclosure(false);

	if (isOpen) {
		return (
			<Input
				resourceId={resourceId}
				quantity={quantity}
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
			<span className="block w-full truncate">
				{Number(quantity).toFixed(2)}
			</span>
		</div>
	);
}

function Input({
	quantity: initialQuantity,
	resourceId,
	projectId,
	onClose,
}: {
	quantity: number;
	resourceId: number;
	projectId: number;
	onClose: () => void;
}) {
	const ref = useRef<HTMLDivElement>(null);

	const [quantity, setQuantity] = useState(initialQuantity);

	const isDirty = initialQuantity !== quantity;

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
				data: { volume: quantity },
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
			className="box-border flex size-full flex-[0_0_100px] items-center px-[4px]! pr-[22px] [&>span]:text-right"
		>
			<form onSubmit={onSubmit}>
				<NumberInput
					defaultValue={quantity}
					onUpdate={(e) => setQuantity(Number(e))}
					size="m"
					disabled={isPending}
					autoFocus
				/>
				<input className="hidden" type="submit" />
			</form>
		</div>
	);
}
