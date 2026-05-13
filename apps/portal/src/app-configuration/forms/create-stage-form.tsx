'use client';

import { zodResolver } from '@manage-easy/hook-forms';
import { FormField, TextArea, TextInput } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import { useCreateStage } from '@manage-easy/sdk/hooks/stages';
import type { CreateStageDto } from '@manage-easy/sdk/types';
import { createStageDtoSchema } from '@manage-easy/sdk/zod';

import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';

export function CreateStageForm({ onSuccess }: { onSuccess?: () => void }) {
	const form = useForm<CreateStageDto>({
		resolver: zodResolver(createStageDtoSchema),
		mode: 'onChange',
		defaultValues: {
			title: '',
			description: '',
			// works: [],
		},
	});
	// const { fields, append, remove } = useFieldArray({
	//   control: form.control,
	//   name: 'works',
	// });
	const { mutateAsync: createStage } = useCreateStage({
		mutation: {
			onSuccess: async () => {
				form.reset();
				onSuccess?.();
			},
		},
	});

	return (
		<FormWrapper form={form} onSubmit={(data) => createStage({ data })}>
			<FormField required label="Название" direction="column">
				<TextInput
					control={form.control}
					name="title"
					placeholder="Введите название"
				/>
			</FormField>
			<FormField label="Описание" direction="column">
				<TextArea
					control={form.control}
					name="description"
					placeholder="Введите описание"
					minRows={3}
				/>
			</FormField>
			{/*<Divider />*/}
			{/*<Text variant="subheader-2">Работы</Text>*/}
			{/*<div className="flex flex-col gap-[16px]">*/}
			{/*  {fields.map((work, index) => (*/}
			{/*    <div*/}
			{/*      className="flex w-full items-end justify-between gap-4 rounded-xl border border-black/10 p-[12px]"*/}
			{/*      key={work.id}*/}
			{/*    >*/}
			{/*      <FormField*/}
			{/*        className="w-full"*/}
			{/*        label={`Работа №${index + 1}`}*/}
			{/*        required*/}
			{/*      >*/}
			{/*        <WorkSelect*/}
			{/*          name={`works.${index}.workId`}*/}
			{/*          numberValue*/}
			{/*          defaultValue={undefined}*/}
			{/*          control={form.control}*/}
			{/*        />*/}
			{/*      </FormField>*/}
			{/*      <FormField label="Кол-во" className="w-[200px]">*/}
			{/*        <NumberInput*/}
			{/*          name={`works.${index}.quantity`}*/}
			{/*          control={form.control}*/}
			{/*          placeholder="Введите кол-во"*/}
			{/*        />*/}
			{/*      </FormField>*/}
			{/*      <Button*/}
			{/*        view="outlined-danger"*/}
			{/*        size="l"*/}
			{/*        onClick={() => remove(index)}*/}
			{/*      >*/}
			{/*        <Icon data={TrashBin} />*/}
			{/*      </Button>*/}
			{/*    </div>*/}
			{/*  ))}*/}
			{/*  <div className="w-full">*/}
			{/*    /!* @ts-expect-error *!/*/}
			{/*    <CreateButton onClick={() => append({ quantity: 0 })}>*/}
			{/*      Добавить работу*/}
			{/*    </CreateButton>*/}
			{/*  </div>*/}
			{/*</div>*/}
		</FormWrapper>
	);
}
