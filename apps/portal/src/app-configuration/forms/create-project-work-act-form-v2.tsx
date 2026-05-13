import { CreateWorkActSelectWorks } from '@/app-configuration/forms/create-work-act-form/select-works';

import { PreviewAttachment } from '@/components/(attachments)/attachment-preview-card';
import { AttachmentsPreviewSection } from '@/components/(attachments)/attachments-preview-section';
import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';
import { Button } from '@gravity-ui/uikit';
import { Tabs } from '@gravity-ui/uikit/legacy';
import { Show } from '@manage-easy/gravity-ui-extended';
import {
	DatePicker,
	FormField,
	Select,
	TextArea,
	UseFormReturn,
	useForm,
	zodResolver,
} from '@manage-easy/hook-forms';
import { useCreateWorkAct } from '@manage-easy/sdk/hooks/workActs';
import {
	CounterpartyCategory,
	CreatePlanPaymentDto,
	CreateWorkActDto,
	ProjectWorkEntity,
	WorkActStatus,
} from '@manage-easy/sdk/types';
import { createWorkActDtoSchema } from '@manage-easy/sdk/zod';
import { PropsWithChildren, createContext, use, useRef, useState } from 'react';
import { createStore, useStore } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { CounterpartySelect } from '../form-controls-hooked/counterparty';
import { workActStatusOptions } from '../mappers/work-act-status';
import {
	CreateWorkActStoreProvider,
	useCreateWorkActStore,
} from './create-work-act-form/store';
import { WorkTableView } from './create-work-act-form/work-table';

export function CreateProjectWorkActForm({
	projectId,
	initialWorks,
	onSuccess,
	works = [],
}: {
	onSuccess: () => void;
	projectId: number;
	initialWorks?: ProjectWorkEntity[];
	works: ProjectWorkEntity[];
}) {
	const [step, setStep] = useState(1);

	return (
		<>
			<Tabs
				className="mt-[-10px]!"
				activeTab={step.toString()}
				onSelectTab={(e) => setStep(Number(e))}
				items={[
					{ id: '1', title: 'Работы' },
					{ id: '2', title: 'Зарплаты' },
					{ id: '3', title: 'Данные' },
				]}
			/>
			<CreateWorkActStoreProvider
				initState={{
					remainingWorks:
						works?.filter(
							(work) =>
								!initialWorks?.some(
									(initialResource) => initialResource.id === work.id,
								),
						) ?? [],
					selectedWorks: initialWorks ?? [],
				}}
			>
				<PlanPaymentsStoreProvider>
					<Show when={step === 1}>
						<CreateWorkActSelectWorks />
					</Show>
					<Show when={step === 2}>
						<WorkTableView />
					</Show>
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
				</PlanPaymentsStoreProvider>
			</CreateWorkActStoreProvider>
		</>
	);
}

function InfoView({
	show,
	onSuccess,
	projectId,
}: { show: boolean; onSuccess?: () => void; projectId: number }) {
	const [attachments, setAttachments] = useState<PreviewAttachment[]>([]);
	const form = useForm<Omit<CreateWorkActDto, 'items'>>({
		resolver: zodResolver(
			// @ts-ignore
			createWorkActDtoSchema.omit({ items: true }),
		),
		mode: 'onChange',
		defaultValues: {
			comment: '',
			attachments: [],
			projectId,
			status: WorkActStatus.Open,
		},
	});

	if (!show) {
		return null;
	}

	return (
		<div className="pt-[12px]">
			<CreateWorkActFormWrapper
				attachments={attachments}
				onSuccess={onSuccess}
				form={form}
			>
				<div className="grid gap-4 md:grid-cols-3">
					<FormField className="md:col-span-3" required label="Статус">
						<Select
							options={workActStatusOptions}
							control={form.control}
							name="status"
							placeholder="Выберите статус"
						/>
					</FormField>
					<FormField className="md:col-span-3" label="Субподрядчик">
						<CounterpartySelect
							categories={[CounterpartyCategory.Subcontractor]}
							control={form.control}
							name="subcontractorId"
						/>
					</FormField>
					<FormField className="md:col-span-3" label="Примечание">
						<TextArea
							control={form.control}
							name="comment"
							placeholder="Введите примечание"
							minRows={3}
						/>
					</FormField>

					<FormField className="md:col-span-3" label="До даты">
						<DatePicker
							control={form.control}
							name="date"
							className="w-full!"
						/>
					</FormField>
				</div>
				<FormField label="Вложения">
					<AttachmentsPreviewSection
						attachments={attachments}
						setAttachments={setAttachments}
						limit={3}
						small
						smallGrid
						hideHeader
					/>
				</FormField>
			</CreateWorkActFormWrapper>
		</div>
	);
}

function CreateWorkActFormWrapper({
	form,
	children,
	onSuccess,
	attachments,
}: PropsWithChildren<{
	form: UseFormReturn<Omit<CreateWorkActDto, 'items'>>;
	onSuccess?: () => void;
	attachments: PreviewAttachment[];
}>) {
	const selectedWorks = useCreateWorkActStore((state) => state.selectedWorks);
	const planPayments = usePlanPaymentsStore((state) => state.planPayments);
	const { mutateAsync: createWorkAct } = useCreateWorkAct({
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
				createWorkAct({
					data: {
						...data,
						attachments,
						planPayments,
						items: selectedWorks.map((selectedWork) => ({
							amount: selectedWork.actualAmount,
							projectWorkId: selectedWork.id,
							comment: selectedWork.comment ?? '',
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
