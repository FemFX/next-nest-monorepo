import { UnitMeasureSelect } from '@/app-configuration/form-controls/unit-measure';
import { useOutsideClick } from '@gravity-ui/uikit';
import { useUpdateProjectResource } from '@manage-easy/sdk/hooks/projectsResources';
import { getProjectStagesQueryKey } from '@manage-easy/sdk/hooks/projectsStages';
import { UnitMeasureEntity } from '@manage-easy/sdk/types';
import { useDisclosure } from '@mantine/hooks';
import { useQueryClient } from '@tanstack/react-query';
import { type FormEvent, RefObject, useRef, useState } from 'react';

export function EstimateEditorResourceUnitMeasure({
	unitMeasure,
	projectId,
	resourceId,
	disabled = false,
}: {
	unitMeasure?: UnitMeasureEntity;
	projectId: number;
	resourceId: number;
	disabled?: boolean;
}) {
	const [isOpen, { open, close }] = useDisclosure(false);

	if (isOpen && !disabled) {
		return (
			<Input
				onClose={close}
				resourceId={resourceId}
				projectId={projectId}
				unitMeasure={unitMeasure}
			/>
		);
	}

	return (
		<div
			onClick={open}
			onKeyDown={open}
			className="box-border cursor-pointer flex size-full flex-[0_0_200px] items-center justify-start pl-5 pr-[22px] text-left [&>div]:mt-0 [&>span]:text-right"
		>
			<span className="justify-start! text-left! block w-[80px] truncate">
				{unitMeasure?.alias ?? '-'}
			</span>
		</div>
	);
}

function Input({
	onClose,
	unitMeasure: initialUnitMeasure,
	projectId,
	resourceId,
}: {
	onClose: () => void;
	unitMeasure?: UnitMeasureEntity;
	projectId: number;
	resourceId: number;
}) {
	const ref = useRef<HTMLDivElement>(null);

	const [measureSelectOpen, setMeasureSelectOpen] = useState(true);
	const [measureId, setMeasureId] = useState(initialUnitMeasure?.id ?? null);

	const isDirty = initialUnitMeasure?.id !== measureId;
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
				data: { unitMeasureId: measureId ?? undefined },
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
			if (!measureSelectOpen) {
				void submitAction();
				onClose();
			}
		},
	});

	return (
		<div
			ref={ref}
			className="box-border flex size-full flex-[0_0_200px] items-center justify-start px-[4px]! pl-5 pr-[22px] text-left [&>div]:mt-0 [&>span]:text-right"
		>
			<form onSubmit={onSubmit}>
				<span className="justify-start! text-left! block w-full truncate">
					<UnitMeasureSelect
						open={measureSelectOpen}
						onOpenChange={setMeasureSelectOpen}
						placeholder="ед. из."
						value={measureId ? [measureId.toString()] : []}
						onUpdate={(e) => setMeasureId(e[0] ? Number(e[0]) : null)}
						filterable
					/>
				</span>
				<input className="hidden" type="submit" />
			</form>
		</div>
	);
}
