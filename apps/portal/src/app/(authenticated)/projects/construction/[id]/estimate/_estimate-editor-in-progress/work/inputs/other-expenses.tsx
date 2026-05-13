import { DiffCol } from '@/components/ui/diff-col';
import { useOutsideClick } from '@gravity-ui/uikit';
import { getProjectStagesQueryKey } from '@manage-easy/sdk/hooks/projectsStages';
import { useUpdateProjectWork } from '@manage-easy/sdk/hooks/projectsWorks';
import { NumberInput } from '@manage-easy/ui';
import { formatPrice } from '@manage-easy/utils';
import { useDisclosure } from '@mantine/hooks';
import { useQueryClient } from '@tanstack/react-query';
import { type FormEvent, RefObject, useRef, useState } from 'react';

export function EstimateEditorWorkOtherExpenses({
	otherExpenses,
	planOtherExpenses,
	workId,
	projectId,
}: {
	otherExpenses: number;
	planOtherExpenses: number;
	workId: number;
	projectId: number;
}) {
	const [isOpen, { open, close }] = useDisclosure(false);

	if (isOpen) {
		return (
			<Input
				onClose={close}
				workId={workId}
				otherExpenses={otherExpenses}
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
				<DiffCol current={otherExpenses} base={planOtherExpenses}>
					{formatPrice(Number(otherExpenses), { maximumFractionDigits: 2 })}
				</DiffCol>
			</span>
		</div>
	);
}

function Input({
	otherExpenses: initialOtherExpenses,
	projectId,
	workId,
	onClose,
}: {
	otherExpenses: number;
	projectId: number;
	workId: number;
	onClose: () => void;
}) {
	const ref = useRef<HTMLDivElement>(null);

	const [otherExpenses, setOtherExpenses] = useState(initialOtherExpenses);

	const isDirty = initialOtherExpenses !== otherExpenses;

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
				data: { otherExpenses: otherExpenses },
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
					defaultValue={otherExpenses}
					onUpdate={(e) => setOtherExpenses(Number(e))}
					size="m"
					priceFormat
					autoFocus
				/>
				<input className="hidden" type="submit" />
			</form>
		</div>
	);
}
