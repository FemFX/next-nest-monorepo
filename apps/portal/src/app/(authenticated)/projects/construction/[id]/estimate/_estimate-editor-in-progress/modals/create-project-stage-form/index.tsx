import { ResourceTypeLabel } from '@/app-configuration/labels/resource-type';
import { StagesList } from '@/app-configuration/lists/stages-list';
import { CreateButton } from '@/components/ui/create-button';
import { SingleSelect } from '@/components/ui/inputs/single-select';
import { ArrowLeft, Plus, TrashBin } from '@gravity-ui/icons';
import {
	Button,
	Icon,
	Label,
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
import {
	getProjectStagesQueryKey,
	useCreateProjectStage,
} from '@manage-easy/sdk/hooks/projectsStages';
import { useGetResourcesOptions } from '@manage-easy/sdk/hooks/resources';
import { useGetStage } from '@manage-easy/sdk/hooks/stages';
import { useGetWorksOptions } from '@manage-easy/sdk/hooks/works';
import {
	type CreateProjectStageDto,
	type ResourceOptionEntity,
	StageEntity,
	type WorkOptionEntity,
} from '@manage-easy/sdk/types';
import { createProjectStageDtoSchema } from '@manage-easy/sdk/zod';
import { For } from '@manage-easy/ui';
import { useDisclosure } from '@mantine/hooks';
import { useQueryClient } from '@tanstack/react-query';
import { RefObject, useRef, useState } from 'react';
import { z } from 'zod';
import { AddEstimateItemHeader } from './add-stage-header';
import { EstimateEditorResourceQuantity } from './resource-inputs/quantity';
import { EstimateEditorResourceSupplier } from './resource-inputs/supplier';
import { EstimateEditorResourceUnitMeasure } from './resource-inputs/unit-measure';
import { EstimateEditorResourceUnitPrice } from './resource-inputs/unit-price';
import { EstimateEditorWorkSubcontractors } from './work-inputs/subcontractors';
import { EstimateEditorWorkUnitMeasure } from './work-inputs/unit-measure';
import { EstimateEditorWorkUnitPrice } from './work-inputs/unit-price';

export function CreateProjectStageForm({
	projectId,
	onSuccess,
}: {
	projectId: number;
	onSuccess?: () => void;
}) {
	const form = useForm({
		resolver: zodResolver(
			z.object({
				stageId: z.coerce.number().optional(),
			}),
		),
		mode: 'onChange',
	});
	const stageId = form.watch('stageId');

	const { data: workOptions } = useGetWorksOptions();
	const { data: resourceOptions } = useGetResourcesOptions();

	if (!stageId) {
		return (
			<Form className="w-full" form={form}>
				<StagesList name="stageId" control={form.control} />
			</Form>
		);
	}

	return (
		<CreateProjectStageFormLayer1
			stageId={stageId}
			onClose={() => form.setValue('stageId', undefined)}
			projectId={projectId}
			onSuccess={onSuccess}
			workOptions={workOptions}
			resourceOptions={resourceOptions}
		/>
	);
}

function CreateProjectStageFormLayer1({
	stageId,
	onClose,
	projectId,
	onSuccess,
	workOptions,
	resourceOptions,
}: {
	stageId: number;
	onClose: () => void;
	projectId: number;
	onSuccess?: () => void;
	workOptions?: WorkOptionEntity[];
	resourceOptions?: ResourceOptionEntity[];
}) {
	const { data: stage } = useGetStage(stageId);

	if (!stage || !workOptions || !resourceOptions) {
		return <LoadingStageForm onClose={onClose} />;
	}

	return (
		<CreateProjectStageFormLayer2
			stageId={stageId}
			onClose={onClose}
			projectId={projectId}
			onSuccess={onSuccess}
			stage={stage}
			workOptions={workOptions}
			resourceOptions={resourceOptions}
		/>
	);
}

function LoadingStageForm({ onClose }: { onClose: () => void }) {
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

function CreateProjectStageFormLayer2({
	stageId,
	onClose,
	projectId,
	onSuccess,
	stage,
	workOptions,
	resourceOptions,
}: {
	stageId: number;
	onClose: () => void;
	projectId: number;
	onSuccess?: () => void;
	stage: StageEntity;
	workOptions: WorkOptionEntity[];
	resourceOptions: ResourceOptionEntity[];
}) {
	const form = useForm<CreateProjectStageDto>({
		resolver: zodResolver(createProjectStageDtoSchema),
		mode: 'onChange',
		defaultValues: {
			stageId,
			isOverhead: true,
			works: stage.works.map(({ work }, index) => ({
				workId: work.id,
				unitMeasureId: work.unitMeasure?.id,
				subcontractorIds: [],
				volume: 1,
				order: index,
				unitPrice: work.unitPrice,
				isOverhead: true,
				resources: [],
				// resources: work.resources.map(({ resource, volume, volumeFrozen }) => {
				// 	// const workVolume = (resource.workQuantities??[]).find(w => w.workId)?.volume
				// 	return {
				// 		type: resource.type,
				// 		title: resource.title,
				// 		description: resource.description,
				// 		resourceId: resource.id,
				// 		unitMeasureId: resource.unitMeasure.id,
				// 		volume: volume || 1,
				// 		volumeFrozen,
				// 		unitPrice: resource.unitPrice,
				// 		isInteger: resource.isInteger,
				// 		isOverhead: true,
				// 	};
				// }),
			})),
		},
	});

	const queryClient = useQueryClient();
	const { mutateAsync: createProjectStage, isPending } = useCreateProjectStage({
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

	const {
		fields: works,
		append: appendWork,
		remove: removeWork,
	} = useFieldArray({ control: form.control, name: 'works' });

	const usedWorkIds = works.map((work) => work.workId);
	const filteredWorks = workOptions.filter(
		(item) => !usedWorkIds.includes(Number(item.value)),
	);

	return (
		<Form
			className="flex max-h-[calc(100vh-20px*2)] w-full flex-col p-[24px]"
			form={form}
			onSubmit={form.handleSubmit((data) =>
				createProjectStage({ projectId, data }),
			)}
		>
			<div className="mb-4">
				<Button type="button" onClick={onClose} view="flat" size="m">
					<Icon data={ArrowLeft} />
					<Text variant="subheader-3">{stage.title}</Text>
				</Button>
			</div>
			<AddEstimateItemHeader />
			<div className="flex-[1_1_auto] overflow-y-scroll">
				<div className="flex h-full flex-col gap-[24px] py-2.5">
					<div className="w-full rounded-[8px] border border-[#97B4FF]/50 py-[12px]">
						<For each={works}>
							{(work, index) => (
								<WorkFieldArrayItem
									key={work.workId.toString()}
									form={form}
									index={index}
									removeWork={removeWork}
									workTitle={
										workOptions.find((e) => e.value === work.workId.toString())
											?.content ?? ''
									}
									resourceOptions={resourceOptions}
								/>
							)}
						</For>
						<SingleSelect
							options={filteredWorks}
							placeholder="Выберите работу"
							filterable
							width="max"
							renderControl={({ triggerProps, ref }) => (
								<div
									// @ts-ignore
									ref={ref}
									className="border border-transparent py-[16px]"
								>
									<div className="h-8 pl-[calc(35px)] pr-[24px]">
										<CreateButton size="m" {...triggerProps}>
											<Icon data={Plus} />
											Добавить работу
										</CreateButton>
									</div>
								</div>
							)}
							onUpdate={async (e) => {
								const selectedItem = filteredWorks.find(
									(item) => item.value === e,
								);
								if (selectedItem) {
									appendWork({
										workId: selectedItem.data.id,
										unitPrice: selectedItem.data.unitPrice,
										unitMeasureId: selectedItem.data.unitMeasure.id,
										volume: 1,
										isOverhead: true,
										resources: [],
										// resources: selectedItem.data.resources.map((e) => ({
										// 	type: e.resource.type,
										// 	description: e.resource.description,
										// 	volume: e.volume,
										// 	unitPrice: e.resource.unitPrice,
										// 	resourceId: e.resource.id,
										// 	isInteger: e.resource.isInteger,
										// 	unitMeasureId: e.resource.unitMeasure.id,
										// 	isOverhead: true,
										// })),
										subcontractorIds: [],
									});
								}
							}}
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
	index,
	removeWork,
	form,
	workTitle,
	resourceOptions,
}: {
	index: number;
	removeWork: (index: number) => void;
	form: UseFormReturn<CreateProjectStageDto>;
	workTitle: string;
	resourceOptions: ResourceOptionEntity[];
}) {
	const [isPopupOpen, { open: openPopup, close: closePopup }] = useDisclosure();
	const [quantity, setQuantity] = useState(
		form.getValues(`works.${index}.volume`) ?? '',
	);
	const [prevQuantity, setPrevQuantity] = useState(quantity);
	const [showResources, setShowResources] = useState(true);
	const [coefficient, setCoefficient] = useState<number>(1);
	const ref = useRef<HTMLDivElement>(null);

	useOutsideClick({
		ref: ref as RefObject<HTMLDivElement>,
		handler: () => closePopup(),
	});

	return (
		<>
			<div className="group relative grid h-10 cursor-default grid-cols-[minmax(180px,1fr)_150px_140px_150px_200px] justify-between px-[26px] py-0 text-sm leading-4 text-[rgba(0,0,0,0.8)] hover:bg-[#97B4FF]/10">
				<div
					className="size-full box-border flex flex-[0_0_100px] cursor-pointer items-center"
					onClick={() => setShowResources((prev) => !prev)}
					onKeyDown={() => setShowResources((prev) => !prev)}
				>
					{/* <Tooltip
						closeDelay={0}
						content={showResources ? 'Свернуть' : 'Развернуть'}
						openDelay={0}
					>
						<Button
							className="h-[32px]! flex items-center justify-center"
							size="s"
							type="button"
							view="flat-secondary"
						>
							<ArrowToggle direction={showResources ? 'bottom' : 'right'} />
						</Button>
					</Tooltip> */}
					<div
						className="block w-full truncate pl-2.5 text-left"
						title={workTitle}
					>
						{workTitle}
					</div>
				</div>
				{/* <EstimateEditorWorkQuantity index={index} /> */}
				<div
					ref={ref}
					className="box-border flex size-full flex-[0_0_100px] cursor-pointer items-center pr-[22px] [&>span]:text-right"
				>
					<TextInput
						name={`works.${index}.volume`}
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
				<EstimateEditorWorkUnitMeasure index={index} />
				<EstimateEditorWorkUnitPrice index={index} />
				<EstimateEditorWorkSubcontractors index={index} />
				<div className="z-100 absolute right-[12px] top-1/2 flex h-8 -translate-y-1/2 items-center justify-center">
					<Tooltip content="Удалить" openDelay={0}>
						<Button
							size="s"
							type="button"
							view="flat-secondary"
							onClick={(e) => {
								e.stopPropagation();
								removeWork(index);
							}}
						>
							<Icon data={TrashBin} size={14} />
						</Button>
					</Tooltip>
				</div>
			</div>
			<QuantityPopup
				ref={ref as RefObject<HTMLDivElement>}
				isPopupOpen={isPopupOpen}
				closePopup={closePopup}
				coefficient={coefficient}
				form={form}
				index={index}
				setQuantity={setQuantity}
				quantity={Number(quantity)}
				setPrevQuantity={setPrevQuantity}
			/>
			{/* {showResources && (
				<div className="relative bg-[rgba(98,125,139,0.05)]">
					<ResourceFieldArray
						form={form}
						nestIndex={index}
						resourceOptions={resourceOptions}
					/>
				</div>
			)} */}
		</>
	);
}

function QuantityPopup({
	ref,
	coefficient,
	index,
	isPopupOpen,
	setQuantity,
	form,
	closePopup,
	quantity,
	setPrevQuantity,
}: {
	ref: RefObject<HTMLDivElement>;
	isPopupOpen: boolean;
	coefficient: number;
	index: number;
	setQuantity: (e: number) => void;
	form: UseFormReturn<CreateProjectStageDto>;
	closePopup: () => void;
	quantity: number;
	setPrevQuantity: (e: number) => void;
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
							setQuantity(form.getValues(`works.${index}.volume`) ?? 1);
							closePopup();
						}}
					>
						Нет
					</Button>
					<Button
						view="action"
						onClick={(e) => {
							setPrevQuantity(quantity);
							const resources =
								form.getValues(`works.${index}.resources`) ?? [];

							resources.map((resource, nestIndex) => {
								if (
									!(resource as unknown as { volumeFrozen: boolean })
										.volumeFrozen &&
									resource.volume
								) {
									const newValue = resource.volume * coefficient;
									form.setValue(
										`works.${index}.resources.${nestIndex}.volume`,
										resource.isInteger
											? Math.ceil(newValue)
											: Number.parseFloat(
													(resource.volume * coefficient).toFixed(2),
												),
									);
								}
							});
							setQuantity(form.getValues(`works.${index}.volume`) ?? 1);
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
	nestIndex,
	form,
	resourceOptions,
}: {
	nestIndex: number;
	form: UseFormReturn<CreateProjectStageDto>;
	resourceOptions: ResourceOptionEntity[];
}) {
	const { fields, remove, append } = useFieldArray({
		control: form.control,
		name: `works.${nestIndex}.resources`,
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
							nestIndex={nestIndex}
							allowDecimal={false}
						/>
						<EstimateEditorResourceUnitMeasure
							index={index}
							nestIndex={nestIndex}
						/>
						<EstimateEditorResourceUnitPrice
							index={index}
							nestIndex={nestIndex}
						/>
						<EstimateEditorResourceSupplier
							index={index}
							nestIndex={nestIndex}
						/>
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
