import { CounterpartySelect } from '@/app-configuration/form-controls/counterparty';
import { useOutsideClick } from '@gravity-ui/uikit';
import { EmptyColumnSymbol } from '@manage-easy/data-table';
import { getProjectStagesQueryKey } from '@manage-easy/sdk/hooks/projectsStages';
import { useUpdateProjectWork } from '@manage-easy/sdk/hooks/projectsWorks';
import { CounterpartyCategory } from '@manage-easy/sdk/types';
import { useDisclosure } from '@mantine/hooks';
import { useQueryClient } from '@tanstack/react-query';
import { type FormEvent, RefObject, useRef, useState } from 'react';

export function EstimateEditorWorkSubcontractors({
	subcontractors,
	projectId,
	workId,
}: {
	subcontractors: { id: number; title: string }[];
	projectId: number;
	workId: number;
}) {
	const [isOpen, { open, close }] = useDisclosure(false);

	if (isOpen) {
		return (
			<Input
				workId={workId}
				projectId={projectId}
				subcontractorsIDs={subcontractors.map((e) => e.id)}
				onClose={close}
			/>
		);
	}

	return (
		<div
			className="box-border flex size-full flex-[0_0_100px] cursor-pointer items-center pr-[22px] [&>span]:text-right"
			onClick={open}
			onKeyDown={open}
		>
			<span
				className="block w-full truncate"
				title={
					subcontractors.length === 0
						? undefined
						: subcontractors.map((s) => s.title).join(', ')
				}
			>
				{subcontractors.length === 0
					? EmptyColumnSymbol
					: subcontractors.map((s) => s.title).join(', ')}
			</span>
		</div>
	);
}

function Input({
	projectId,
	workId,
	subcontractorsIDs: initialSubcontractorsIDs,
	onClose,
}: {
	projectId: number;
	workId: number;
	subcontractorsIDs: number[];
	onClose: () => void;
}) {
	const ref = useRef<HTMLDivElement>(null);

	const [subcontractorSelectOpen, setSubcontractorSelectOpen] = useState(true);
	const [subcontractors, setSubcontractors] = useState(
		initialSubcontractorsIDs,
	);

	const isDirty =
		JSON.stringify(initialSubcontractorsIDs.toSorted()) !==
		JSON.stringify(subcontractors.toSorted());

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
				data: { subcontractorIds: subcontractors },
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
			if (!subcontractorSelectOpen) {
				void submitAction();
				onClose();
			}
		},
	});

	return (
		<div
			ref={ref}
			className="box-border flex size-full flex-[0_0_100px] items-center pr-[22px] [&>span]:text-right"
		>
			<form onSubmit={onSubmit}>
				<span className="block w-full truncate">
					<CounterpartySelect
						categories={[CounterpartyCategory.Subcontractor]}
						open={subcontractorSelectOpen}
						placeholder="Субподрядчик"
						multiple
						value={Array.isArray(subcontractors) ? subcontractors : []}
						onOpenChange={setSubcontractorSelectOpen}
						onUpdate={(e) => {
							if (Array.isArray(e)) {
								setSubcontractors(e);
							}
						}}
						hasClear
						filterable
					/>
				</span>
				<input className="hidden" type="submit" />
			</form>
		</div>
	);
}
