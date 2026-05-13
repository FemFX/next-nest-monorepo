// import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';
// import { Alert, Button } from '@gravity-ui/uikit';
// import { NumberInput, zodResolver } from '@manage-easy/hook-forms';
// import { useForm } from '@manage-easy/hook-forms';
// import type { SplitResourceRequestDto } from '@manage-easy/sdk/types';
// import { splitResourceRequestDtoSchema } from '@manage-easy/sdk/zod';
// import type { z } from 'zod';

// type SplitResourceFormProps = {
// 	id: number;
// 	maxQuantity: number;
// 	isPending: boolean;
// 	onSubmit: (data: z.infer<typeof splitResourceRequestDtoSchema>) => void;
// };

// export const SplitResourceForm = ({
// 	isPending,
// 	onSubmit,
// 	maxQuantity,
// }: SplitResourceFormProps) => {
// 	const form = useForm<SplitResourceRequestDto>({
// 		resolver: zodResolver(splitResourceRequestDtoSchema),
// 		mode: 'onChange',
// 		defaultValues: {
// 			parts: [maxQuantity / 2, maxQuantity / 2],
// 		},
// 	});
// 	const parts = form.watch('parts');

// 	const remainingAmount = maxQuantity - parts.reduce((a, b) => a + b, 0);
// 	const isInvalidSplit =
// 		remainingAmount !== 0 ||
// 		parts.length < 2 ||
// 		!parts.every((part) => part > 0);

// 	return (
// 		<FormWrapper
// 			submitButtonText="Разделить"
// 			disabled={isInvalidSplit || isPending}
// 			form={form}
// 			onSubmit={(data) => onSubmit(data)}
// 		>
// 			{parts.map((_, index) => (
// 				<NumberInput
// 					name={`parts.${index}`}
// 					key={`parts.${index.toString()}`}
// 					className="input"
// 					placeholder="Введите число"
// 				/>
// 			))}
// 			{remainingAmount !== 0 &&
// 				(remainingAmount > 0 ? (
// 					<Alert
// 						theme="danger"
// 						title={`Ошибка разделения.Увеличьте количество на ${remainingAmount.toFixed(2)}`}
// 					/>
// 				) : (
// 					<Alert
// 						theme="danger"
// 						title={`Ошибка разделения.Уменьшите количество на ${-remainingAmount.toFixed(2)}`}
// 					/>
// 				))}
// 			<Button onClick={() => form.setValue('parts', [...parts, 0])}>
// 				Добавить часть
// 			</Button>
// 		</FormWrapper>
// 	);
// };
