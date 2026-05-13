import type { DetailedHTMLProps, FormHTMLAttributes } from 'react';

import {
	type FieldValues,
	FormProvider,
	type UseFormReturn,
} from 'react-hook-form';

export type FormProps<
	TFieldValues extends FieldValues = FieldValues,
	// biome-ignore lint: reason
	TContext = any,
	TTransformedValues extends FieldValues | undefined = undefined,
> = DetailedHTMLProps<FormHTMLAttributes<HTMLFormElement>, HTMLFormElement> & {
	form: UseFormReturn<TFieldValues, TContext, TTransformedValues>;
};

export function Form<
	TFieldValues extends FieldValues = FieldValues,
	// biome-ignore lint: reason
	TContext = any,
	TTransformedValues extends FieldValues | undefined = undefined,
>({
	children,
	form,
	...props
}: FormProps<TFieldValues, TContext, TTransformedValues>) {
	return (
		<FormProvider {...form}>
			<form {...props}>{children}</form>
		</FormProvider>
	);
}
