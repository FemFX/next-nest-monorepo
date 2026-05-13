import { ResourceTypeLabel } from '@/app-configuration/labels/resource-type';
import { WorksList } from '@/app-configuration/lists/works-list';
import { CreateButton } from '@/components/ui/create-button';
import { SingleSelect } from '@/components/ui/inputs/single-select';
import { ArrowLeft, TrashBin } from '@gravity-ui/icons';
import {
	Button,
	Icon,
	Label,
	Loader,
	Popup,
	Skeleton,
	Text,
	Tooltip,
	useOutsideClick,
} from '@gravity-ui/uikit';
import {
	Form,
	SubmitButton,
	TextInput,
	UseFormReturn,
	useFieldArray,
	zodResolver,
} from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import { getProjectStagesQueryKey } from '@manage-easy/sdk/hooks/projectsStages';
import { useCreateProjectWork } from '@manage-easy/sdk/hooks/projectsWorks';
import { useGetWork } from '@manage-easy/sdk/hooks/works';
import {
	CreateProjectWorkDto,
	type ResourceOptionEntity,
	WorkEntity,
} from '@manage-easy/sdk/types';
import { createProjectWorkDtoSchema } from '@manage-easy/sdk/zod';
import { For, Overlay } from '@manage-easy/ui';
import { useDisclosure } from '@mantine/hooks';
import { useQueryClient } from '@tanstack/react-query';
import { RefObject, useEffect, useRef, useState } from 'react';
import { z } from 'zod';
import { AddEstimateItemHeader } from './add-work-header';
import { EstimateEditorResourceQuantity } from './resource-inputs/quantity';
import { EstimateEditorResourceSupplier } from './resource-inputs/supplier';
import { EstimateEditorResourceUnitMeasure } from './resource-inputs/unit-measure';
import { EstimateEditorResourceUnitPrice } from './resource-inputs/unit-price';
import { EstimateEditorWorkSubcontractors } from './work-inputs/subcontractors';
import { EstimateEditorWorkUnitMeasure } from './work-inputs/unit-measure';
import { EstimateEditorWorkUnitPrice } from './work-inputs/unit-price';

export function CreateProjectWorkForm({
	stageId,
	projectId,
	onSuccess,
	order,
}: {
	stageId: number;
	projectId: number;
	onSuccess?: () => void;
	order?: number;
}) {
	const form = useForm({
		resolver: zodResolver(
			z.object({
				workId: z.coerce.number().optional(),
			}),
		),
		mode: 'onChange',
	});
	const workId = form.watch('workId');

	const queryClient = useQueryClient();
	const { mutateAsync: createProjectWork, isPending } = useCreateProjectWork({
		mutation: {
			onSuccess: async () => {
				form.reset();
				onSuccess?.();
				await queryClient.invalidateQueries({
					queryKey: getProjectStagesQueryKey(projectId),
				});
			},
		},
	});

	const { data: work } = useGetWork(workId as number, {
		query: { enabled: !!workId },
	});
	useEffect(() => {
		async function create() {
			if (work) {
				await createProjectWork({
					stageId,
					data: {
						workId: work.id,
						unitMeasureId: work.unitMeasure?.id,
						subcontractorIds: [],
						volume: 1,
						order,
						unitPrice: work.unitPrice,
						resources: [],
					},
				});
			}
		}
		if (work) {
			create();
		}
	}, [work, createProjectWork, stageId, order]);

	return (
		<div className="size-full relative">
			<Form className="w-full" form={form}>
				<WorksList name="workId" control={form.control} />
			</Form>
			<Overlay visible={isPending}>
				<Loader size="l" />
			</Overlay>
		</div>
	);
}
// export function CreateProjectWorkForm({
// 	stageId,
// 	projectId,
// 	onSuccess,
// 	order,
// }: {
// 	stageId: number;
// 	projectId: number;
// 	onSuccess?: () => void;
// 	order?: number;
// }) {
// 	const form = useForm({
// 		resolver: zodResolver(
// 			z.object({
// 				workId: z.coerce.number().optional(),
// 			}),
// 		),
// 		mode: 'onChange',
// 	});
// 	const workId = form.watch('workId');

// 	const { data: resourceOptions } = useGetResourcesOptions();

// 	if (!workId) {
// 		return (
// 			<Form className="w-full" form={form}>
// 				<WorksList name="workId" control={form.control} />
// 			</Form>
// 		);
// 	}

// 	return (
// 		<CreateProjectWorkFormLayer1
// 			workId={workId}
// 			projectId={projectId}
// 			onClose={() => form.setValue('workId', undefined)}
// 			stageId={stageId}
// 			order={order}
// 			onSuccess={onSuccess}
// 			resourceOptions={resourceOptions}
// 		/>
// 	);
// }

function CreateProjectWorkFormLayer1({
	workId,
	projectId,
	onClose,
	stageId,
	onSuccess,
	resourceOptions,
	order,
}: {
	workId: number;
	projectId: number;
	onClose: () => void;
	stageId: number;
	onSuccess?: () => void;
	resourceOptions?: ResourceOptionEntity[];
	order?: number;
}) {
	const { data: work } = useGetWork(workId);

	if (!work || !resourceOptions) {
		return <LoadingWorkForm onClose={onClose} />;
	}

	return (
		<CreateProjectWorkFormLayer2
			workId={workId}
			projectId={projectId}
			onClose={onClose}
			stageId={stageId}
			order={order}
			onSuccess={onSuccess}
			work={work}
			resourceOptions={resourceOptions}
		/>
	);
}

function LoadingWorkForm({ onClose }: { onClose: () => void }) {
	return (
		<div className="flex w-full flex-col gap-4 p-[24px]">
			<div>
				<Button type="button" onClick={onClose} view="flat" size="m">
					<Icon data={ArrowLeft} />
					<Text variant="subheader-3">Загрузка...</Text>
				</Button>
			</div>
			<AddEstimateItemHeader />
			<div className="flex h-full flex-col gap-[24px] overflow-y-auto py-2.5">
				<div className="w-full rounded-[8px] border border-[#97B4FF]/50 py-[12px]">
					{Array.from({ length: 12 }).map((_, i) => (
						<div className="w-full px-6 py-2" key={i}>
							<Skeleton className="h-4 w-full" />
						</div>
					))}
				</div>
			</div>
			<div className="flex items-center justify-end gap-4 pb-[10px]">
				<Button size="l" onClick={onClose} className="min-w-[128px]">
					Отмена
				</Button>
				<Button
					className="min-w-[128px]"
					size="l"
					type="submit"
					view="action"
					loading
				>
					Добавить
				</Button>
			</div>
		</div>
	);
}

function CreateProjectWorkFormLayer2({
	projectId,
	workId,
	onClose,
	stageId,
	onSuccess,
	work,
	resourceOptions,
	order,
}: {
	projectId: number;
	workId: number;
	onClose: () => void;
	stageId: number;
	onSuccess?: () => void;
	work: WorkEntity;
	resourceOptions: ResourceOptionEntity[];
	order?: number;
}) {
	const form = useForm<CreateProjectWorkDto>({
		resolver: zodResolver(createProjectWorkDtoSchema),
		mode: 'onChange',
		defaultValues: {
			workId: workId,
			unitMeasureId: work.unitMeasure?.id,
			subcontractorIds: [],
			volume: 1,
			order,
			isOverhead: true,
			unitPrice: work.unitPrice,
			resources: work.resources.map(({ resource, volume, volumeFrozen }) => ({
				type: resource.type,
				title: resource.title,
				description: resource.description,
				resourceId: resource.id,
				unitMeasureId: resource.unitMeasure.id,
				volume: volume ?? 1,
				volumeFrozen,
				unitPrice: resource.unitPrice,
				isInteger: resource.isInteger,
				isOverhead: true,
			})),
		},
	});

	const queryClient = useQueryClient();
	const { mutateAsync: createProjectWork, isPending } = useCreateProjectWork({
		mutation: {
			onSuccess: async () => {
				form.reset();
				onSuccess?.();
				await queryClient.invalidateQueries({
					queryKey: getProjectStagesQueryKey(projectId),
				});
			},
		},
	});

	return (
		<Form
			className="flex max-h-[calc(100vh-20px*2)] w-full flex-col p-[24px]"
			form={form}
			onSubmit={form.handleSubmit((data) =>
				createProjectWork({ stageId, data }),
			)}
		>
			<div className="mb-4">
				<Button type="button" onClick={onClose} view="flat" size="m">
					<Icon data={ArrowLeft} />
					<Text variant="subheader-3">{work.title}</Text>
				</Button>
			</div>
			<AddEstimateItemHeader />
			<div className="flex-[1_1_auto] overflow-y-scroll">
				<div className="flex h-full flex-col gap-[24px] py-2.5">
					<div className="w-full rounded-[8px] border border-[#97B4FF]/50 py-[12px]">
						<WorkFieldArrayItem
							form={form}
							workTitle={work.title}
							resourceOptions={resourceOptions}
						/>
					</div>
				</div>
			</div>
			<div className="flex items-center justify-end gap-4 pt-[10px]">
				<Button
					size="l"
					onClick={onClose}
					className="min-w-[128px]"
					loading={isPending}
				>
					Отмена
				</Button>
				<SubmitButton className="min-w-[128px]" loading={isPending}>
					Добавить
				</SubmitButton>
			</div>
		</Form>
	);
}

export function WorkFieldArrayItem({
	form,
	workTitle,
	resourceOptions,
}: {
	form: UseFormReturn<CreateProjectWorkDto>;
	workTitle: string;
	resourceOptions: ResourceOptionEntity[];
}) {
	const [isPopupOpen, { open: openPopup, close: closePopup }] = useDisclosure();
	const [quantity, setQuantity] = useState(form.getValues('volume') ?? '');
	const [prevQuantity, setPrevQuantity] = useState(quantity);
	const [coefficient, setCoefficient] = useState<number>(1);
	const ref = useRef<HTMLDivElement>(null);

	useOutsideClick({
		ref: ref as RefObject<HTMLDivElement>,
		handler: () => closePopup(),
	});
	return (
		<>
			<div className="group relative grid h-10 cursor-default grid-cols-[minmax(180px,1fr)_150px_140px_150px_200px] justify-between px-[26px] py-0 text-sm leading-4 text-[rgba(0,0,0,0.8)] hover:bg-[#97B4FF]/10">
				<div className="size-full box-border flex flex-[0_0_100px] cursor-pointer items-center">
					<div
						className="block w-full truncate pl-2.5 text-left"
						title={workTitle}
					>
						{workTitle}
					</div>
				</div>
				{/* <EstimateEditorWorkQuantity /> */}
				<div
					ref={ref}
					className="box-border flex size-full flex-[0_0_100px] cursor-pointer items-center pr-[22px] [&>span]:text-right"
				>
					<TextInput
						control={form.control}
						name="volume"
						onUpdate={(e) => {
							const value = Number(e);
							if (value) {
								if (prevQuantity !== 0 && value !== 0) {
									setCoefficient(value / Number(prevQuantity));
									openPopup();
								} else {
									setCoefficient(1);
								}
								setQuantity(e);
							}
						}}
						placeholder="Введите объем"
						size="m"
					/>
				</div>
				<EstimateEditorWorkUnitMeasure />
				<EstimateEditorWorkUnitPrice />
				<EstimateEditorWorkSubcontractors />
			</div>
			<QuantityPopup
				ref={ref as RefObject<HTMLDivElement>}
				isPopupOpen={isPopupOpen}
				closePopup={closePopup}
				coefficient={coefficient}
				form={form}
				setQuantity={setQuantity}
				setPrevQuantity={setPrevQuantity}
				quantity={Number(quantity)}
			/>
			<div className="relative bg-[rgba(98,125,139,0.05)]">
				<ResourceFieldArray form={form} resourceOptions={resourceOptions} />
			</div>
		</>
	);
}

function QuantityPopup({
	ref,
	coefficient,
	isPopupOpen,
	setQuantity,
	setPrevQuantity,
	form,
	closePopup,
	quantity,
}: {
	ref: RefObject<HTMLDivElement>;
	isPopupOpen: boolean;
	coefficient: number;
	setQuantity: (e: number) => void;
	setPrevQuantity: (e: number) => void;
	form: UseFormReturn<CreateProjectWorkDto>;
	closePopup: () => void;
	quantity: number;
}) {
	return (
		<Popup anchorRef={ref} placement="top" open={isPopupOpen}>
			<div className="flex max-w-[250px] flex-col p-4">
				<Text variant="subheader-2" className="mb-2">
					Выполнить перерасчет?
				</Text>
				<Text variant="body-short" className="leading-5! mb-4">
					Коэффициент изменения объема ресурсов в работе:&nbsp;
					<Label theme="unknown">x{coefficient.toFixed(2)}</Label>
				</Text>
				<div className="flex items-center justify-end gap-[16px]">
					<Button
						onClick={() => {
							setPrevQuantity(quantity);
							setQuantity(form.getValues('volume') ?? 1);
							closePopup();
						}}
					>
						Нет
					</Button>
					<Button
						view="action"
						onClick={(e) => {
							setPrevQuantity(quantity);
							const resources = form.getValues('resources') ?? [];

							resources.map((resource, nestIndex) => {
								if (
									!(resource as unknown as { volumeFrozen: boolean })
										.volumeFrozen &&
									resource.volume
								) {
									const newValue = resource.volume * coefficient;
									form.setValue(
										`resources.${nestIndex}.volume`,
										resource.isInteger
											? Math.ceil(newValue)
											: Number.parseFloat(
													(resource.volume * coefficient).toFixed(2),
												),
									);
								}
							});
							setQuantity(form.getValues('volume') ?? 1);
							closePopup();
						}}
					>
						Пересчитать
					</Button>
				</div>
			</div>
		</Popup>
	);
}

function ResourceFieldArray({
	form,
	resourceOptions,
}: {
	form: UseFormReturn<CreateProjectWorkDto>;
	resourceOptions: ResourceOptionEntity[];
}) {
	const { fields, remove, append } = useFieldArray({
		control: form.control,
		name: 'resources',
	});

	const resourceIDs = fields.map((r) => r.resourceId);
	const filteredData = resourceOptions.filter(
		(item) => !resourceIDs.includes(Number(item.value)),
	);
	const resources = fields
		.map((field) => {
			const resource = resourceOptions.find(
				(e) => e.value === field.resourceId.toString(),
			);
			if (!resource) {
				return null;
			}

			return {
				...field,
				type: resource.data.type,
				title: resource.content,
			};
		})
		.filter((e) => e !== null);

	return (
		<>
			<For each={resources}>
				{(item, index) => (
					<div
						key={item.id}
						className="group relative grid h-10 grid-cols-[minmax(180px,1fr)_150px_140px_150px_200px] justify-between px-[26px] py-0 text-sm leading-4 text-[rgba(0,0,0,0.8)] hover:bg-[#97B4FF]/10"
					>
						<div className="size-full box-border flex flex-[0_0_100px] items-center pl-[25px]">
							<ResourceTypeLabel value={item.type} short size="xs" />
							<span
								className="block w-full select-text truncate pl-2.5 text-left"
								title={item.title}
							>
								{item.title}
							</span>
						</div>
						<EstimateEditorResourceQuantity
							index={index}
							allowDecimal={!item.isInteger}
						/>
						<EstimateEditorResourceUnitMeasure index={index} />
						<EstimateEditorResourceUnitPrice index={index} />
						<EstimateEditorResourceSupplier index={index} />
						<div className="z-100 absolute right-[12px] top-1/2 flex h-8 -translate-y-1/2 items-center justify-center">
							<Tooltip content="Удалить" openDelay={0}>
								<Button
									size="s"
									type="button"
									view="flat-secondary"
									onClick={(e) => {
										e.stopPropagation();
										remove(index);
									}}
								>
									<Icon data={TrashBin} size={14} />
								</Button>
							</Tooltip>
						</div>
					</div>
				)}
			</For>
			<SingleSelect
				options={filteredData}
				placeholder="Выберите ресурс"
				width="max"
				filterable
				renderControl={({ triggerProps, ref }) => (
					<div
						// @ts-ignore
						ref={ref}
						className="relative h-10 justify-between px-[26px] py-0"
					>
						<div className="size-full box-border flex items-center pl-[25px]">
							<CreateButton size="s" view="outlined-action" {...triggerProps}>
								Добавить ресурс
							</CreateButton>
						</div>
					</div>
				)}
				onUpdate={async (e) => {
					const selectedItem = filteredData.find((item) => item.value === e);
					if (selectedItem) {
						append({
							resourceId: selectedItem.data.id,
							volume: 1,
							unitPrice: selectedItem.data.unitPrice,
							unitMeasureId: selectedItem.data.unitMeasure.id,
							isInteger: selectedItem.data.isInteger,
							isOverhead: true,
						});
					}
				}}
			/>
		</>
	);
}
