'use client';

import { NumberInput, zodResolver } from '@manage-easy/hook-forms';
import { FormField, TextArea, TextInput } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import { useCreateWork } from '@manage-easy/sdk/hooks/works';
import type { CreateWorkDto, WorkEntity } from '@manage-easy/sdk/types';
import { createWorkDtoSchema } from '@manage-easy/sdk/zod';

import { UnitMeasureSelect } from '@/app-configuration/form-controls-hooked/unit-measure';
import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';
import { successToast } from '@/lib/toaster';

export function CreateWorkForm({
	onSuccess,
}: {
	onSuccess?: (data?: WorkEntity) => void;
}) {
	const form = useForm<CreateWorkDto>({
		resolver: zodResolver(createWorkDtoSchema),
		mode: 'onChange',
		defaultValues: {
			title: '',
			unitPrice: 0,
		},
	});
	// const { fields, append, remove } = useFieldArray({
	//   control: form.control,
	//   name: 'resources',
	// });

	const { mutateAsync: createWork } = useCreateWork({
		mutation: {
			onSuccess: async (data) => {
				form.reset();
				onSuccess?.(data);
				successToast('works-create-success', 'Работа успешно создана');
			},
		},
	});

	return (
		<FormWrapper form={form} onSubmit={(data) => createWork({ data })}>
			<FormField required label="Название">
				<TextInput
					control={form.control}
					name="title"
					placeholder="Введите название"
				/>
			</FormField>
			<FormField label="Описание">
				<TextArea
					control={form.control}
					name="description"
					placeholder="Введите описание"
					minRows={3}
				/>
			</FormField>
			<FormField required label="Цена за единицу">
				<div className="flex">
					<NumberInput
						priceFormat
						control={form.control}
						name="unitPrice"
						pin="round-brick"
					/>
					<UnitMeasureSelect
						numberValue
						control={form.control}
						name="unitMeasureId"
						placeholder="Выберите единицу измерения"
						pin="brick-round"
					/>
				</div>
			</FormField>
			<FormField
				required
				label="Продолжительность"
				labelHelpPopover="Базовая продолжительность работы, указывается по умолчанию при формировании ГПР"
			>
				<NumberInput
					control={form.control}
					name="duration"
					placeholder="Введите продолжительность"
				/>
			</FormField>
			{/* <Divider /> */}
			{/*<Text variant="subheader-2">Ресурсы</Text>*/}
			{/*<div className="flex flex-col gap-[16px]">*/}
			{/*  {fields.map((work, index) => (*/}
			{/*    <div*/}
			{/*      className="flex w-full flex-col gap-4 rounded-xl border border-black/10 p-[12px]"*/}
			{/*      key={work.id}*/}
			{/*    >*/}
			{/*      <div className="flex w-full items-end justify-between gap-4">*/}
			{/*        <FormField*/}
			{/*          className="w-full"*/}
			{/*          label={`Ресурс №${index + 1}`}*/}
			{/*          required*/}
			{/*        >*/}
			{/*          <ResourceSelect*/}
			{/*            name={`resources.${index}.resourceId`}*/}
			{/*            numberValue*/}
			{/*            defaultValue={undefined}*/}
			{/*            control={form.control}*/}
			{/*          />*/}
			{/*        </FormField>*/}
			{/*        <Button*/}
			{/*          view="outlined-danger"*/}
			{/*          size="l"*/}
			{/*          onClick={() => remove(index)}*/}
			{/*        >*/}
			{/*          <Icon data={TrashBin} />*/}
			{/*        </Button>*/}
			{/*      </div>*/}
			{/*      <div className="grid grid-cols-3 gap-4">*/}
			{/*        <FormField label="Кол-во" className="w-full">*/}
			{/*          <NumberInput*/}
			{/*            name={`resources.${index}.quantity`}*/}
			{/*            control={form.control}*/}
			{/*            placeholder="Введите кол-во"*/}
			{/*          />*/}
			{/*        </FormField>*/}
			{/*        <div className="col-span-2 flex items-center gap-4">*/}
			{/*          <FormField*/}
			{/*            label="Кол-во зафиксировано?"*/}
			{/*            labelHelpPopover="Флаг, который указывает на то, что этот кол-во этого ресурса в работе не зависит от объема работы"*/}
			{/*          >*/}
			{/*            <Switch*/}
			{/*              control={form.control}*/}
			{/*              name={`resources.${index}.isFrozen`}*/}
			{/*            />*/}
			{/*          </FormField>*/}
			{/*          <FormField*/}
			{/*            label="Кол-во является целым числом?"*/}
			{/*            labelHelpPopover="Флаг, который указывает на то, что этот кол-во этого ресурса в работе может быть только целым числом"*/}
			{/*          >*/}
			{/*            <Switch*/}
			{/*              control={form.control}*/}
			{/*              name={`resources.${index}.isInt`}*/}
			{/*            />*/}
			{/*          </FormField>*/}
			{/*        </div>*/}
			{/*      </div>*/}
			{/*    </div>*/}
			{/*  ))}*/}
			{/*  <div className="w-full">*/}
			{/*    <CreateButton*/}
			{/*      onClick={() =>*/}
			{/*        append({*/}
			{/*          resourceId: 0,*/}
			{/*          quantity: 0,*/}
			{/*          isFrozen: false,*/}
			{/*          isInt: false,*/}
			{/*        })*/}
			{/*      }*/}
			{/*    >*/}
			{/*      Добавить ресурс*/}
			{/*    </CreateButton>*/}
			{/*  </div>*/}
			{/*</div>*/}
		</FormWrapper>
	);
}
