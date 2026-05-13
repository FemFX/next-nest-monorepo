import { UnitMeasureSelect } from '@/app-configuration/form-controls/unit-measure';
import { useOutsideClick } from '@gravity-ui/uikit';
import { getProjectStagesQueryKey } from '@manage-easy/sdk/hooks/projectsStages';
import { useUpdateProjectWork } from '@manage-easy/sdk/hooks/projectsWorks';
import { UnitMeasureEntity } from '@manage-easy/sdk/types';
import { useDisclosure } from '@mantine/hooks';
import { useQueryClient } from '@tanstack/react-query';
import { type FormEvent, RefObject, useRef, useState } from 'react';

export function EstimateEditorWorkUnitMeasure({
	unitMeasure,
	projectId,
	workId,
	disabled,
}: {
	unitMeasure?: UnitMeasureEntity | null;
	projectId: number;
	workId: number;
	disabled?: boolean;
}) {
	const [isOpen, { open, close }] = useDisclosure(false);

	if (isOpen && !disabled) {
		return (
			<Input
				onClose={close}
				workId={workId}
				projectId={projectId}
				unitMeasure={unitMeasure}
			/>
		);
	}

	return (
		<div
			className="box-border flex size-full flex-[0_0_100px] cursor-pointer items-center justify-start pl-5 pr-[22px] text-left [&>div]:mt-0 [&>span]:text-right"
			onClick={open}
			onKeyDown={open}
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
	workId,
}: {
	onClose: () => void;
	unitMeasure?: UnitMeasureEntity | null;
	projectId: number;
	workId: number;
}) {
	const ref = useRef<HTMLDivElement>(null);

	const [measureSelectOpen, setMeasureSelectOpen] = useState(true);
	const [measureId, setMeasureId] = useState(initialUnitMeasure?.id ?? null);

	const isDirty = initialUnitMeasure?.id !== measureId;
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
				data: {
					unitMeasureId: measureId ?? undefined,
				},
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
