import { TrashBin } from '@gravity-ui/icons';
import { Button, Icon } from '@gravity-ui/uikit';
import { splitPlanPaymentDtoSchema } from '@manage-easy/sdk/zod';
import { NumberInput } from '@manage-easy/ui';
import { formatPrice } from '@manage-easy/utils';
import { useState } from 'react';
import type { z } from 'zod';

type SplitPlanPaymentFormProps = {
	paymentId: number;
	amount: number;
	isPending: boolean;
	onSubmit: (data: z.infer<typeof splitPlanPaymentDtoSchema>) => void;
};

export const SplitPlanPaymentForm = ({
	isPending,
	onSubmit,
	amount,
}: SplitPlanPaymentFormProps) => {
	const [parts, setParts] = useState<number[]>([
		amount / 2,
		amount - amount / 2,
	]);

	const handlePartChange = (index: number, value: number | null) => {
		const updatedParts = [...parts];
		updatedParts[index] = value ?? 0;
		setParts(updatedParts);
	};

	const splitAmount = parts.reduce((a, b) => a + b, 0);
	const remainingAmount = amount - splitAmount;
	const isInvalidSplit =
		remainingAmount !== 0 ||
		parts.length < 2 ||
		!parts.every((part) => part > 0);

	const handleAddPart = () => {
		if (parts.length >= 10) return; // Limit to 10 parts
		setParts([...parts, 0]);
	};

	const handleRemovePart = (index: number) => {
		const updatedParts = parts.filter((_, i) => i !== index);
		setParts(updatedParts);
	};

	const handleSubmit = (event: React.FormEvent) => {
		event.preventDefault();
		if (isInvalidSplit || isPending) return;

		onSubmit(parts);
	};

	return (
		<div className="flex flex-col gap-4">
			<div
				className={
					isInvalidSplit ? 'text-red-500 font-bold' : 'text-green-500 font-bold'
				}
			>
				Распределено {formatPrice(splitAmount)} из {formatPrice(amount)}
			</div>
			<form className="flex flex-col gap-4" onSubmit={handleSubmit}>
				{parts.map((_, index) => (
					<div key={`row-${index}`} className="flex items-center gap-4">
						<NumberInput
							value={parts[index]}
							placeholder="Введите сумму"
							priceFormat
							onUpdate={(value) => handlePartChange(index, Number(value))}
							size="l"
						/>
						<Button
							size="l"
							view="outlined"
							onClick={() => handleRemovePart(index)}
						>
							<Icon data={TrashBin} />
						</Button>
					</div>
				))}
				<Button onClick={handleAddPart} size="m">
					Добавить часть
				</Button>
				<Button
					type="submit"
					disabled={isInvalidSplit || isPending}
					className="min-w-[128px]"
					view="action"
					size="l"
				>
					Разделить
				</Button>
			</form>
		</div>
	);
};
