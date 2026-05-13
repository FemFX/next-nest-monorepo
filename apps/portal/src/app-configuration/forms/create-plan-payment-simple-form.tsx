import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';
import { TrashBin } from '@gravity-ui/icons';
import { Button, Icon } from '@gravity-ui/uikit';
import {
	DatePicker,
	NumberInput,
	TextInput,
	useFieldArray,
	useForm,
} from '@manage-easy/hook-forms';
import { CreatePlanPaymentsDto, PlanPaymentType } from '@manage-easy/sdk/types';
import { createPlanPaymentsDtoSchema } from '@manage-easy/sdk/zod';
import { formatPrice } from '@manage-easy/utils';
import type { z } from 'zod';

type CreatePlanPaymentsFormProps = {
	orderId?: number;
	amount: number;
	title: string;
	isPending: boolean;
	onSubmit: (data: z.infer<typeof createPlanPaymentsDtoSchema>) => void;
};

export const CreatePlanPaymentsForm = ({
	isPending,
	onSubmit,
	amount,
	title,
	orderId,
}: CreatePlanPaymentsFormProps) => {
	const form = useForm<{
		parts: CreatePlanPaymentsDto;
	}>({
		defaultValues: {
			parts: [
				{
					amount,
					type: PlanPaymentType.Income,
					title: title,
					description: '',
					date: new Date(),
					supplyOrderId: orderId,
				},
			],
		},
		mode: 'onChange',
	});

	const { fields, append, update, remove } = useFieldArray({
		control: form.control,
		name: 'parts',
	});

	const parts = form.watch('parts');
	const splitAmount = parts.reduce((total, part) => total + part.amount, 0);
	const remainingAmount = amount - splitAmount;
	const isInvalidSplit =
		remainingAmount !== 0 || !parts.every((part) => part.amount > 0);

	const handleAddPart = () => {
		if (fields.length >= 10) return; // Limit to 10 parts
		if (fields.length === 1) {
			const halfAmount = parts[0].amount / 2;
			form.setValue('parts.0.amount', halfAmount);
			append({
				amount: halfAmount,
				type: PlanPaymentType.Income,
				title: title,
				description: '',
				date: new Date(),
				supplyOrderId: orderId,
			});
		} else {
			append({
				amount: 0,
				type: PlanPaymentType.Income,
				title: title,
				description: '',
				date: new Date(),
				supplyOrderId: orderId,
			});
		}
	};

	// const handleFormSubmit = (data: { parts: CreatePlanPaymentsDto }) => {
	// 	if (isInvalidSplit || isPending) return;
	// 	onSubmit(data.parts);
	// };

	return (
		<div className="flex flex-col gap-4">
			<div
				className={
					isInvalidSplit ? 'text-red-500 font-bold' : 'text-green-500 font-bold'
				}
			>
				Распределено {formatPrice(splitAmount)} из {formatPrice(amount)}
			</div>
			<FormWrapper
				form={form}
				disabled={isInvalidSplit || isPending}
				submitButtonText="Сохранить"
				onSubmit={(data) => onSubmit(data.parts)}
			>
				{fields.map((field, index) => (
					<div key={field.id} className="flex items-center gap-4">
						<DatePicker
							className="w-full!"
							control={form.control}
							name={`parts.${index}.date`}
						/>
						<TextInput
							control={form.control}
							name={`parts.${index}.description`}
							placeholder="Введите тип"
						/>
						<NumberInput
							control={form.control}
							name={`parts.${index}.amount`}
							placeholder="Введите сумму"
							priceFormat
						/>
						<TextInput
							control={form.control}
							name={`parts.${index}.description`}
							placeholder="Введите скрепку"
						/>
						<Button size="l" view="outlined" onClick={() => remove(index)}>
							<Icon data={TrashBin} />
						</Button>
					</div>
				))}
				<Button onClick={handleAddPart} size="m">
					{parts.length === 1 ? 'Разделить' : 'Добавить часть'}
				</Button>
			</FormWrapper>
		</div>
	);
};
