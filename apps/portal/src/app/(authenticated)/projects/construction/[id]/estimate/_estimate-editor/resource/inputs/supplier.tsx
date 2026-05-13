import { CounterpartySelect } from '@/app-configuration/form-controls/counterparty';
import { useOutsideClick } from '@gravity-ui/uikit';
import { EmptyColumnSymbol } from '@manage-easy/data-table';
import { useUpdateProjectResource } from '@manage-easy/sdk/hooks/projectsResources';
import { getProjectStagesQueryKey } from '@manage-easy/sdk/hooks/projectsStages';
import { CounterpartyCategory } from '@manage-easy/sdk/types';
import { useDisclosure } from '@mantine/hooks';
import { useQueryClient } from '@tanstack/react-query';
import { type FormEvent, RefObject, useRef, useState } from 'react';

export function EstimateEditorResourceSupplier({
	supplier,
	projectId,
	resourceId,
}: {
	supplier?: { id: number; title: string };
	projectId: number;
	resourceId: number;
}) {
	const [isOpen, { open, close }] = useDisclosure(false);

	if (isOpen) {
		return (
			<Input
				resourceId={resourceId}
				projectId={projectId}
				supplierId={supplier?.id}
				onClose={close}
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
				{supplier ? supplier.title : EmptyColumnSymbol}
			</span>
		</div>
	);
}

function Input({
	projectId,
	resourceId,
	supplierId: initialSupplierId,
	onClose,
}: {
	projectId: number;
	resourceId: number;
	supplierId?: number;
	onClose: () => void;
}) {
	const ref = useRef<HTMLDivElement>(null);

	const [supplierSelectOpen, setSupplierSelectOpen] = useState(true);
	const [supplierId, setSupplierId] = useState(initialSupplierId ?? null);

	const isDirty = supplierId !== initialSupplierId;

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
				data: { supplierId: supplierId ?? undefined },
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
			if (!supplierSelectOpen) {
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
						categories={[CounterpartyCategory.Supplier]}
						open={supplierSelectOpen}
						placeholder="Поставщик"
						value={supplierId ?? null}
						onOpenChange={setSupplierSelectOpen}
						onUpdate={(e) => setSupplierId(e as number | null)}
						hasClear
						filterable
					/>
				</span>
				<input className="hidden" type="submit" />
			</form>
		</div>
	);
}
