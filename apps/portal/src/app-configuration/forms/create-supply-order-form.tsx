import { CounterpartySelect } from '@/app-configuration/form-controls-hooked/counterparty';
import { CompareListView } from '@/app-configuration/forms/create-order-supply-form/resource-compare';
import { CreateSupplyOrderSelectResources } from '@/app-configuration/forms/create-order-supply-form/select-resources';
import { supplyOrderStatusOptions } from '@/app-configuration/mappers/supply-order-status';
import { PreviewAttachment } from '@/components/(attachments)/attachment-preview-card';
import { AttachmentsPreviewSection } from '@/components/(attachments)/attachments-preview-section';
import { DialogWrapper } from '@/components/ui/dialogs/dialog-wrapper';
import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';
import { Button, Divider, Tab, TabList } from '@gravity-ui/uikit';
import { Show } from '@manage-easy/gravity-ui-extended';
import {
	DatePicker,
	FormField,
	NumberInput,
	Select,
	TextArea,
	TextInput,
	UseFormReturn,
	useForm,
	zodResolver,
} from '@manage-easy/hook-forms';
import { useCreateSupplyOrder } from '@manage-easy/sdk/hooks/supplyOrders';
import {
	CounterpartyCategory,
	CreatePlanPaymentDto,
	CreateSupplyOrderDto,
	PlanPaymentType,
	type ProjectResourceEntity,
} from '@manage-easy/sdk/types';
import {
	createPlanPaymentDtoSchema,
	createSupplyOrderDtoSchema,
} from '@manage-easy/sdk/zod';
import { PropsWithChildren, createContext, use, useRef, useState } from 'react';
import { createStore, useStore } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import {
	CreateSupplyOrderStoreProvider,
	useCreateSupplyOrderStore,
} from './create-order-supply-form/store';

export function CreateSupplyOrderForm({
	projectId,
	initialResources,
	onSuccess,
	resources = [],
}: {
	onSuccess: () => void;
	projectId: number;
	initialResources?: ProjectResourceEntity[];
	resources: ProjectResourceEntity[];
}) {
	const [step, setStep] = useState(1);

	return (
		<>
			<TabList
				className="mt-[-10px]! mb-[16px]"
				value={step.toString()}
				onUpdate={(e) => setStep(Number(e))}
			>
				<Tab value="1">Выберите ресурсы</Tab>
				<Tab value="2">Укажите объем и цены</Tab>
				<Tab value="3">Введите данные</Tab>
			</TabList>
			<CreateSupplyOrderStoreProvider
				initState={{
					remainingResources:
						resources?.filter(
							(resource) =>
								!initialResources?.some(
									(initialResource) => initialResource.id === resource.id,
								),
						) ?? [],
					selectedResources:
						initialResources?.map((e) => ({
							...e,
							quantity: e.actualVolume - e.orderedVolume,
						})) ?? [],
				}}
			>
				<PlanPaymentsStoreProvider>
					<SupplierStoreProvider>
						<Show when={step === 1}>
							<Divider />
							<CreateSupplyOrderSelectResources />
							<Divider />
						</Show>
						<Show when={step === 2}>
							<CompareListView />
						</Show>
						{/*<Show when={tab === 'plan-payments'}>*/}
						{/*	<PlanPaymentsView />*/}
						{/*</Show>*/}
						<InfoView
							projectId={projectId}
							onSuccess={onSuccess}
							show={step === 3}
						/>
						{step !== 3 && (
							<div className="flex justify-end gap-4 pt-[16px]">
								<Button
									view="outlined-action"
									size="m"
									disabled={step === 1}
									onClick={() => {
										setStep((prev) => prev - 1);
									}}
								>
									Назад
								</Button>
								<Button
									view="action"
									size="m"
									onClick={() => {
										setStep((prev) => prev + 1);
									}}
								>
									Далее
								</Button>
							</div>
						)}
					</SupplierStoreProvider>
				</PlanPaymentsStoreProvider>
			</CreateSupplyOrderStoreProvider>
		</>
	);
}

// 	const findLowestPriceSupplier = (resource: ProjectResourceEntity) => {
// 		if (!resource?.suppliers?.length) return null;
// 		return resource.suppliers
// 			.filter((supplier) => supplier.unitPrice > 0)
// 			.reduce((min, curr) => (curr.unitPrice < min.unitPrice ? curr : min));
// 	};
//
// 	return (
// 		<>
// 			<ItemSelector
// 				renderItem={(item) => {
// 				}}
// 				renderItemValue={(item) => {
// 					const curr = (resources ?? []).find((r) => r.id === item);
// 					const lowestPriceSupplier = curr
// 						? findLowestPriceSupplier(curr)
// 						: null;
// 					const hasLoverPrice =
// 						lowestPriceSupplier &&
// 						supplierId &&
// 						lowestPriceSupplier.unitPrice <
// 							(curr?.suppliers.find((s) => s.id === supplierId)?.unitPrice ??
// 								0) &&
// 						lowestPriceSupplier.id !== supplierId;
// 					return (
// 						<Tooltip
// 							className="text-red-600"
// 							openDelay={0}
// 							content={`
// 							Поставщик с более низкой ценой за единицу: ${lowestPriceSupplier?.title}:
// 							${formatPrice(lowestPriceSupplier?.unitPrice ?? 0)}
// 						`}
// 							disabled={!hasLoverPrice}
// 						>
// 							<div className={cn({ 'text-red-600': hasLoverPrice })}>
// 								{curr?.title}({curr?.quantity})
// 							</div>
// 						</Tooltip>
// 					);
// 				}}
// 			/>

// function PlanPaymentsView() {
// 	const selectedResources = useCreateSupplyOrderStore(
// 		(state) => state.selectedResources,
// 	);
// 	const suppliers = useMemo(
// 		() => getSuppliers(selectedResources),
// 		[selectedResources],
// 	);
// 	const supplierId = useSupplierStore((state) => state.supplierId);
// 	const suppliersTotal = useMemo(() => {
// 		return suppliers.reduce(
// 			(acc, supplier) => {
// 				const total = selectedResources.reduce((sum, resource) => {
// 					return (
// 						sum +
// 						(resource.suppliers.find((s) => s.id === supplier.id)?.unitPrice ||
// 							resource.unitPrice)
// 					);
// 				}, 0);
// 				acc.by[supplier.id] = total;
// 				acc.min = Math.min(acc.min, total);
// 				return acc;
// 			},
// 			{ by: {} as Record<number, number>, min: Number.MAX_SAFE_INTEGER },
// 		);
// 	}, [selectedResources, suppliers]);

// 	const { planPayments, removePlanPayment } = usePlanPaymentsStore(
// 		(state) => state,
// 	);

// 	const columns = useMemo<ColumnDef<CreatePlanPaymentDto & { id: number }>[]>(
// 		() => [
// 			{
// 				accessorKey: 'title',
// 				header: 'Название',
// 				size: 300,
// 			},
// 			// {
// 			// 	accessorKey: 'description',
// 			// 	header: 'Описание',
// 			// 	size: 400,
// 			// 	cell: (data) => data.getValue<string>() || '—',
// 			// },
// 			{
// 				accessorKey: 'conditions',
// 				header: 'Условия',
// 				size: 400,
// 				cell: (data) => data.getValue<string>(),
// 			},
// 			{
// 				accessorKey: 'date',
// 				header: 'Дата платежа',
// 				size: 200,
// 				cell: (data) => new Date(data.getValue<Date>()).toLocaleDateString(),
// 			},
// 			{
// 				accessorKey: 'amount',
// 				header: 'Сумма платежа',
// 				size: 220,
// 				cell: (data) => formatPrice(data.getValue<number>()),
// 				footer: (table) =>
// 					`${formatPrice(
// 						table.table
// 							.getFilteredRowModel()
// 							.rows.reduce(
// 								(total, row) => total + (row.original.amount || 0),
// 								0,
// 							),
// 					)} / ${formatPrice(supplierId ? suppliersTotal.by[supplierId] : selectedResources.reduce((a, b) => a + b.actualUnitPrice, 0))}`,
// 			},
// 			{
// 				id: 'actions',
// 				header: '',
// 				size: 50,
// 				cell: ({ row }) => (
// 					<DropdownMenu
// 						items={[
// 							{
// 								text: 'Удалить',
// 								action: () => removePlanPayment(row.original.id),
// 							},
// 						]}
// 					/>
// 				),
// 			},
// 		],
// 		[supplierId, suppliersTotal, selectedResources, removePlanPayment],
// 	);
// 	const table = useTable({
// 		columns,
// 		data: planPayments,
// 		getRowId: (row) => row.id.toString(),
// 	});
// 	return (
// 		<div className="size-full pt-[12px]">
// 			<div className="mt-2 max-h-[600px] overflow-auto">
// 				<Table
// 					table={table}
// 					className="compare-resources-table w-full"
// 					withFooter
// 					stickyFooter
// 					stickyHeader
// 				/>
// 			</div>
// 			<CreatePlanPaymentButton />
// 		</div>
// 	);
// }

// function CreatePlanPaymentButton() {
// 	const [isOpen, { close, open }] = useDisclosure();
// 	return (
// 		<>
// 			<CreateButton
// 				size="l"
// 				view="outlined-action"
// 				className="mt-3"
// 				onClick={open}
// 			>
// 				Новый этап оплаты
// 			</CreateButton>
// 			<CreatePlanPaymentModal isOpen={isOpen} onClose={close} />
// 		</>
// 	);
// }

const CreatePlanPaymentModal = ({
	isOpen,
	onClose,
}: { isOpen: boolean; onClose: () => void }) => {
	return (
		<DialogWrapper isOpen={isOpen} onClose={onClose} title="Новый этап оплаты">
			<CreatePlanPaymentForm onSuccess={onClose} />
		</DialogWrapper>
	);
};

function CreatePlanPaymentForm({
	onSuccess,
}: {
	onSuccess?: () => void;
}) {
	const [attachments, setAttachments] = useState<PreviewAttachment[]>([]);
	const form = useForm<CreatePlanPaymentDto>({
		resolver: zodResolver(createPlanPaymentDtoSchema),
		mode: 'onChange',
		defaultValues: {
			title: '',
			description: '',
			attachments: [],
			type: PlanPaymentType.Income,
		},
	});

	const { addPlanPayment, planPayments } = usePlanPaymentsStore(
		(state) => state,
	);

	return (
		<FormWrapper
			submitButtonText="Добавить"
			form={form}
			onSubmit={(data) => {
				addPlanPayment({
					...data,
					attachments,
				});
				onSuccess?.();
			}}
		>
			<div className="grid grid-cols-2 gap-4">
				<FormField label="Дата платежа" required>
					<DatePicker className="w-full" control={form.control} name="date" />
				</FormField>
				<FormField label="Сумма платежа" required>
					<NumberInput control={form.control} name="amount" priceFormat />
				</FormField>
			</div>
			<FormField label="Название" required>
				<TextInput control={form.control} name="title" />
			</FormField>
			<FormField label="Условия оплаты" required>
				<TextArea control={form.control} name="description" minRows={3} />
			</FormField>
			<FormField label="Примечание">
				<TextArea control={form.control} name="description" minRows={3} />
			</FormField>
			<AttachmentsPreviewSection
				attachments={attachments}
				setAttachments={setAttachments}
				limit={3}
			/>
		</FormWrapper>
	);
}

// function getSuppliers(resources: ProjectResourceEntity[]) {
// 	const suppliers = new Map<number, Pick<SupplierEntity, 'id' | 'title'>>();

// 	for (const resource of resources) {
// 		for (const supplier of resource.suppliers) {
// 			if (!suppliers.has(supplier.id)) {
// 				suppliers.set(supplier.id, supplier);
// 			}
// 		}
// 	}

// 	return Array.from(suppliers.values());
// }

function InfoView({
	show,
	onSuccess,
	projectId,
}: { show: boolean; onSuccess?: () => void; projectId: number }) {
	const setSupplierId = useSupplierStore((state) => state.setSupplierId);
	const form = useForm<Omit<CreateSupplyOrderDto, 'resourceRequests'>>({
		resolver: zodResolver(
			// @ts-ignore
			createSupplyOrderDtoSchema.omit({ resourceRequests: true }),
		),
		mode: 'onChange',
		defaultValues: {
			payUntilDate: undefined,
			deliverUntilDate: undefined,
			projectId,
		},
	});

	if (!show) {
		return null;
	}

	return (
		<div className="pt-[12px]">
			<CreateSupplyOrderFormWrapper onSuccess={onSuccess} form={form}>
				<FormField required label="Статус">
					<Select
						options={supplyOrderStatusOptions}
						control={form.control}
						name="status"
						placeholder="Выберите статус"
					/>
				</FormField>
				<FormField required label="Название">
					<TextInput
						control={form.control}
						name="title"
						placeholder="Введите название"
					/>
				</FormField>
				<FormField label="Комментарий">
					<TextArea
						control={form.control}
						name="comment"
						placeholder="Введите комментарий"
						minRows={3}
					/>
				</FormField>
				<FormField
					label="Дата доставки"
					labelHelpPopover="Планируемая дата доставки"
				>
					<DatePicker
						control={form.control}
						name="deliveryDate"
						className="w-full"
					/>
				</FormField>
				<FormField label="Поставщик">
					<CounterpartySelect
						categories={[CounterpartyCategory.Supplier]}
						control={form.control}
						name="supplierId"
						placeholder="Выберите поставщика"
						onSuccess={(e) => {
							if (e) {
								setSupplierId(e.id);
								form.setValue('supplierId', e.id);
							}
						}}
						onUpdate={(e) => setSupplierId(e ? Number(e) : null)}
					/>
				</FormField>
			</CreateSupplyOrderFormWrapper>
		</div>
	);
}

function CreateSupplyOrderFormWrapper({
	form,
	children,
	onSuccess,
}: PropsWithChildren<{
	form: UseFormReturn<Omit<CreateSupplyOrderDto, 'resourceRequests'>>;
	onSuccess?: () => void;
}>) {
	const selectedResources = useCreateSupplyOrderStore(
		(state) => state.selectedResources,
	);
	const planPayments = usePlanPaymentsStore((state) => state.planPayments);
	const { mutateAsync: createOrder } = useCreateSupplyOrder({
		mutation: {
			onSuccess: async () => {
				form.reset();
				onSuccess?.();
			},
		},
	});

	return (
		<FormWrapper
			form={form}
			onSubmit={(data) =>
				createOrder({
					data: {
						...data,
						planPayments,
						resourceRequests: selectedResources.map((selectedResource) => ({
							unitPrice: selectedResource.actualUnitPrice,
							volume: selectedResource.actualVolume,
							projectResourceId: selectedResource.id,
							comment: selectedResource.comment ?? '',
							// TODO
							// comment
						})),
					},
				})
			}
		>
			{children}
		</FormWrapper>
	);
}

type PlanPaymentsState = {
	planPayments: Array<CreatePlanPaymentDto & { id: number }>;
};

type PlanPaymentsActions = {
	addPlanPayment: (stage: CreatePlanPaymentDto) => void;
	removePlanPayment: (stageId: number) => void;
};

type PlanPaymentsStore = PlanPaymentsState & PlanPaymentsActions;

const createPlanPaymentsStore = () => {
	return createStore<PlanPaymentsStore>()(
		immer((set) => ({
			planPayments: [],

			addPlanPayment: (stage) =>
				set((state) => {
					state.planPayments.push({
						...stage,
						id: state.planPayments.length,
					});
				}),

			removePlanPayment: (stageId) =>
				set((state) => {
					state.planPayments = state.planPayments.filter(
						(stage) => stage.id !== stageId,
					);
				}),
		})),
	);
};

type PlanPaymentsStoreApi = ReturnType<typeof createPlanPaymentsStore>;

const PlanPaymentsStoreContext = createContext<
	PlanPaymentsStoreApi | undefined
>(undefined);

const PlanPaymentsStoreProvider = ({ children }: PropsWithChildren) => {
	const storeRef = useRef<PlanPaymentsStoreApi>(undefined);

	if (!storeRef.current) {
		storeRef.current = createPlanPaymentsStore();
	}

	return (
		<PlanPaymentsStoreContext.Provider value={storeRef.current}>
			{children}
		</PlanPaymentsStoreContext.Provider>
	);
};

const usePlanPaymentsStore = <T,>(
	selector: (store: PlanPaymentsStore) => T,
): T => {
	const ctx = use(PlanPaymentsStoreContext);

	if (!ctx) {
		throw new Error(
			'usePlanPaymentsStore must be used within PlanPaymentsStoreProvider',
		);
	}

	return useStore(ctx, selector);
};

type SupplierState = {
	supplierId: number | null;
};

type SupplierActions = {
	setSupplierId: (supplierId: number | null) => void;
};

type SupplierStore = SupplierState & SupplierActions;

const createSupplierStore = () => {
	return createStore<SupplierStore>()(
		immer((set) => ({
			supplierId: null,

			setSupplierId: (supplierId) =>
				set((state) => {
					state.supplierId = supplierId;
				}),
		})),
	);
};

type SupplierStoreApi = ReturnType<typeof createSupplierStore>;

const SupplierStoreContext = createContext<SupplierStoreApi | undefined>(
	undefined,
);

const SupplierStoreProvider = ({ children }: PropsWithChildren) => {
	const storeRef = useRef<SupplierStoreApi>(undefined);

	if (!storeRef.current) {
		storeRef.current = createSupplierStore();
	}

	return (
		<SupplierStoreContext.Provider value={storeRef.current}>
			{children}
		</SupplierStoreContext.Provider>
	);
};

const useSupplierStore = <T,>(selector: (store: SupplierStore) => T): T => {
	const ctx = use(SupplierStoreContext);

	if (!ctx) {
		throw new Error(
			'useSupplierStore must be used within SupplierStoreProvider',
		);
	}

	return useStore(ctx, selector);
};
