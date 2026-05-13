import { SpecificationLinesModal } from '@/app-configuration/modals/specification-line-versions';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import NiceModal from '@ebay/nice-modal-react';
import { Bars, Eye, TrashBin } from '@gravity-ui/icons';
import { Button, Icon, Text, Tooltip } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import { EmptyColumnSymbol } from '@manage-easy/data-table';
import { useHandleProjectSpecificationLines } from '@manage-easy/sdk/hooks/projectSpecificationLines';
import { useHandleProjectSpecificationSections } from '@manage-easy/sdk/hooks/projectSpecificationSections';
import {
	ProjectAgreementOnSpecificationLineAction,
	ProjectStatus,
} from '@manage-easy/sdk/types';
import debounce from 'lodash/debounce';
import { memo, useEffect, useRef, useState } from 'react';

function SortableSpecificationLine({
	line,
	projectId,
	n,
	focusPrev,
	focusNext,
	inputsRefs,
	index,
	projectStatus,
	id,
	isSection,
	forceEdit,
}: {
	forceEdit?: boolean;
	isSection?: boolean;
	line: {
		id: number;
		value: string;
		action: ProjectAgreementOnSpecificationLineAction;
	};
	projectId: number;
	n: string;
	index: number;
	focusNext: (i: number) => void;
	focusPrev: (i: number) => void;
	inputsRefs: React.RefObject<HTMLInputElement[]>;
	projectStatus: ProjectStatus;
	id: string;
}) {
	const { attributes, listeners, setNodeRef, transform, transition } =
		useSortable({
			id,
		});

	return (
		<div
			className={cn('flex items-center gap-2 hover:bg-black/10', {
				'bg-black/10 hover:bg-black/20': isSection,
			})}
			ref={setNodeRef}
			style={{
				transform: CSS.Translate.toString(transform),
				transition,
			}}
			{...attributes}
		>
			<Button view="flat-secondary" size="xs" type="button" {...listeners}>
				<Icon data={Bars} size={12} />
			</Button>

			<SpecificationLine
				projectId={projectId}
				line={line}
				n={n}
				index={index}
				focusNext={focusNext}
				focusPrev={focusPrev}
				inputsRefs={inputsRefs}
				projectStatus={projectStatus}
				forceEdit={forceEdit}
			/>
		</div>
	);
}

const MemorizedSortableSpecificationLine = memo(SortableSpecificationLine);

export { MemorizedSortableSpecificationLine as SortableSpecificationLine };

function SpecificationLine({
	projectId,
	line,
	n,
	focusPrev,
	focusNext,
	inputsRefs,
	index,
	projectStatus,
	forceEdit,
}: {
	forceEdit?: boolean;
	projectId: number;
	line: {
		id: number;
		value: string;
		action: ProjectAgreementOnSpecificationLineAction;
		lineId?: number;
		sectionId?: number;
		order?: number;
	};
	n: string;
	index: number;
	focusNext: (i: number) => void;
	focusPrev: (i: number) => void;
	inputsRefs: React.RefObject<HTMLInputElement[]>;
	projectStatus: ProjectStatus;
}) {
	const inputRef = useRef<HTMLInputElement>(null);

	useEffect(() => {
		if (inputRef.current) {
			inputsRefs.current[index] = inputRef.current;
		}
	}, [index, inputsRefs]);

	return (
		<div
			className={cn('w-full flex items-center py-[6px]', {
				'bg-green-200!':
					line.action === ProjectAgreementOnSpecificationLineAction.Added,
				'bg-yellow-200!':
					line.action === ProjectAgreementOnSpecificationLineAction.Changed,
			})}
		>
			<Text
				variant={!line.sectionId ? 'subheader-2' : 'header-2'}
				className="mr-[0.25em]"
			>
				{n}.
			</Text>
			<SpecificationLineValue
				line={line}
				ref={inputRef}
				focusNext={focusNext}
				focusPrev={focusPrev}
				projectId={projectId}
				index={index}
				projectStatus={projectStatus}
				forceEdit={forceEdit}
			/>
			{line.lineId &&
				line.action === ProjectAgreementOnSpecificationLineAction.Changed && (
					<Button
						type="button"
						size="s"
						view="flat-secondary"
						onClick={() =>
							NiceModal.show(SpecificationLinesModal, {
								projectId,
								specificationLineId: line.id,
							})
						}
					>
						<Icon data={Eye} />
					</Button>
				)}
			{(forceEdit || projectStatus === ProjectStatus.Draft) &&
				line.action !== ProjectAgreementOnSpecificationLineAction.Changed && (
					<DeleteButton
						projectId={projectId}
						lineId={line.lineId}
						sectionId={line.sectionId}
					/>
				)}
		</div>
	);
}

function SpecificationLineValue({
	projectId,
	line,
	focusPrev,
	focusNext,
	ref,
	index,
	projectStatus,
	forceEdit,
}: {
	projectId: number;
	line: {
		id: number;
		value: string;
		action: ProjectAgreementOnSpecificationLineAction;
		lineId?: number;
		sectionId?: number;
		order?: number;
	};
	index: number;
	focusNext: (i: number) => void;
	focusPrev: (i: number) => void;
	ref: React.RefObject<HTMLInputElement | null>;
	projectStatus: ProjectStatus;
	forceEdit?: boolean;
}) {
	const [value, setValue] = useState(line.value);

	const { mutateAsync: handleProjectSpecificationLines } =
		useHandleProjectSpecificationLines();
	const { mutateAsync: handleProjectSpecificationSections } =
		useHandleProjectSpecificationSections();

	const debouncedSave = useRef(
		debounce(async (newValue: string) => {
			if (line.lineId) {
				await handleProjectSpecificationLines({
					projectId,
					data: {
						dataToCreate: [],
						dataToUpdate: [{ id: line.id, value: newValue }],
						dataToDelete: [],
					},
				});
			}
			if (line.sectionId) {
				await handleProjectSpecificationSections({
					projectId,
					data: {
						dataToCreate: [],
						dataToUpdate: [{ id: line.id, value: newValue }],
						dataToDelete: [],
					},
				});
			}
		}, 500),
	).current;

	useEffect(() => {
		return () => {
			debouncedSave.cancel();
		};
	}, [debouncedSave]);

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const newValue = e.target.value;
		setValue(newValue);
		debouncedSave(newValue);
	};

	const handleKeyDown = async (e: React.KeyboardEvent<HTMLInputElement>) => {
		if (e.key === 'ArrowUp') {
			e.preventDefault();
			focusPrev(index);
		} else if (e.key === 'ArrowDown') {
			e.preventDefault();
			focusNext(index);
		}
		// TODO: optimistic update
		// else if (e.key === 'Backspace' && value === '') {
		// 	e.preventDefault();
		// 	await handleProjectSpecificationLines({
		// 		projectId,
		// 		data: {
		// 			dataToCreate: [],
		// 			dataToUpdate: [],
		// 			dataToDelete: [{ id: line.id }],
		// 		},
		// 	});
		// }
	};

	const readOnly =
		(!!line.action || projectStatus !== ProjectStatus.Draft) && !forceEdit;

	return (
		<input
			ref={ref}
			className={cn('g-text  w-full! outline-hidden border-none', {
				'g-text_variant_subheader-2': !!line.lineId,
				'g-text_variant_header-2': !!line.sectionId,
			})}
			placeholder={
				readOnly
					? EmptyColumnSymbol
					: line.lineId
						? 'Введите строку'
						: 'Введите секцию'
			}
			value={value}
			onChange={handleChange}
			onKeyDown={handleKeyDown}
			onPaste={async (e) => {
				e.preventDefault();

				if (!readOnly) {
					const pasteText = e.clipboardData.getData('text').trim();
					const splitted = pasteText
						.split('\n')
						.map((l) => l.trim())
						.filter((l) => l !== '');

					if (splitted.length === 0) return;

					const input = ref.current;
					if (!input) return;

					// Получаем позицию курсора
					const cursorPos = input.selectionStart ?? value.length;
					const beforeCursor = value.slice(0, cursorPos);
					const afterCursor = value.slice(cursorPos);

					// Вставляем первый элемент в текущее место курсора
					const newValue = beforeCursor + splitted[0] + afterCursor;
					setValue(newValue);

					// Устанавливаем новую позицию курсора
					setTimeout(() => {
						if (input) {
							const newCursorPos = cursorPos + splitted[0].length;
							input.setSelectionRange(newCursorPos, newCursorPos);
						}
					}, 0);
					const currentOrder = line.order ?? 0;
					if (line.lineId) {
						await handleProjectSpecificationLines({
							projectId,
							data: {
								dataToCreate: splitted.slice(1).map((item, idx) => ({
									value: item,
									order: currentOrder + 1 + idx,
								})),
								dataToUpdate: [{ id: line.id, value: newValue }],
								dataToDelete: [],
							},
						});
					}
					if (line.sectionId) {
						await handleProjectSpecificationSections({
							projectId,
							data: {
								dataToCreate: splitted
									.slice(1)
									.map((item) => ({ value: item })),
								dataToUpdate: [{ id: line.id, value: newValue }],
								dataToDelete: [],
							},
						});
					}
				}
			}}
			readOnly={readOnly}
		/>
	);
}

function DeleteButton({
	projectId,
	lineId,
	sectionId,
}: { projectId: number; lineId?: number; sectionId?: number }) {
	const { mutateAsync: handleProjectSpecificationLines } =
		useHandleProjectSpecificationLines();
	const { mutateAsync: handleProjectSpecificationSections } =
		useHandleProjectSpecificationSections();

	return (
		<Tooltip content="Удалить">
			<Button
				type="button"
				size="s"
				view="outlined"
				className="flex items-center justify-center"
				onClick={async (e) => {
					e.preventDefault();
					if (lineId) {
						await handleProjectSpecificationLines({
							projectId,
							data: {
								dataToCreate: [],
								dataToUpdate: [],
								dataToDelete: [{ id: lineId }],
							},
						});
					}
					if (sectionId) {
						await handleProjectSpecificationSections({
							projectId,
							data: {
								dataToCreate: [],
								dataToUpdate: [],
								dataToDelete: [{ id: sectionId }],
							},
						});
					}
				}}
			>
				<Icon data={TrashBin} size={14} />
			</Button>
		</Tooltip>
	);
}
