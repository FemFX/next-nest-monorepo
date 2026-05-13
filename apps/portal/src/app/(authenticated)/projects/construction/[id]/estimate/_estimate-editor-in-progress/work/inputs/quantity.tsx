import { Button, Label, Popup, Text, useOutsideClick } from '@gravity-ui/uikit';
import { getProjectStagesQueryKey } from '@manage-easy/sdk/hooks/projectsStages';
import { useUpdateProjectWork } from '@manage-easy/sdk/hooks/projectsWorks';
import { NumberInput } from '@manage-easy/ui';
import { useDisclosure } from '@mantine/hooks';
import { useQueryClient } from '@tanstack/react-query';
import { type FormEvent, RefObject, useRef, useState } from 'react';

export function EstimateEditorWorkQuantity({
	quantity,
	workId,
	projectId,
}: { quantity: number; workId: number; projectId: number }) {
	const [isOpen, { open, close }] = useDisclosure(false);

	if (isOpen) {
		return (
			<Input
				workId={workId}
				quantity={quantity}
				onClose={close}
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
			<span className="block w-full truncate">
				{Number(quantity).toFixed(2)}
			</span>
		</div>
	);
}

function Input({
	quantity: initialQuantity,
	projectId,
	workId,
	onClose,
}: {
	quantity: number;
	projectId: number;
	workId: number;
	onClose: () => void;
}) {
	const [isPopupOpen, { open: openPopup, close: closePopup }] = useDisclosure();
	const [coefficient, setCoefficient] = useState<number>(1);

	const ref = useRef<HTMLDivElement>(null);

	const [quantity, setQuantity] = useState(initialQuantity);

	const isDirty = initialQuantity !== quantity || coefficient !== 1;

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
				data: { volume: quantity },
			}).then(() => {
				if (initialQuantity !== 0 && quantity !== 0) {
					setCoefficient(quantity / initialQuantity);
					openPopup();
				} else {
					onClose();
				}
			});
		} else {
			onClose();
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
		},
	});

	return (
		<>
			<div
				ref={ref}
				className="box-border flex size-full flex-[0_0_100px] cursor-pointer items-center pr-[22px] [&>span]:text-right"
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
			<InputPopup
				anchorRef={ref as RefObject<HTMLDivElement>}
				isOpen={isPopupOpen}
				coefficient={coefficient}
				workId={workId}
				projectId={projectId}
				onClose={() => {
					closePopup();
					onClose();
				}}
			/>
		</>
	);
}

function InputPopup({
	projectId,
	workId,
	onClose,
	coefficient,
	isOpen,
	anchorRef,
}: {
	projectId: number;
	workId: number;
	onClose: () => void;
	coefficient: number;
	isOpen: boolean;
	anchorRef: RefObject<HTMLDivElement>;
}) {
	const queryClient = useQueryClient();
	const { mutateAsync: updateWork, isPending } = useUpdateProjectWork({
		mutation: {
			onSuccess: async () => {
				await queryClient
					.invalidateQueries({
						queryKey: getProjectStagesQueryKey(projectId),
					})
					.then(() => {
						onClose();
					});
			},
		},
	});

	return (
		<Popup anchorRef={anchorRef} placement="top" open={isOpen}>
			<div className="flex max-w-[250px] flex-col p-4">
				<Text variant="subheader-2" className="mb-2">
					Выполнить перерасчет?
				</Text>
				<Text variant="body-short" className="leading-5! mb-4">
					Коэффициент изменения объема ресурсов в работе:&nbsp;
					<Label theme="unknown">x{coefficient.toFixed(2)}</Label>
				</Text>
				<div className="flex items-center justify-end gap-[16px]">
					<Button onClick={onClose} loading={isPending}>
						Нет
					</Button>
					<Button
						view="action"
						onClick={(e) =>
							updateWork({
								id: workId,
								data: { resourcesCoefficient: coefficient },
							})
						}
						loading={isPending}
					>
						Пересчитать
					</Button>
				</div>
			</div>
		</Popup>
	);
}
