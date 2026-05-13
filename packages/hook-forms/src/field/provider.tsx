import { createContext, useContext, useId } from 'react';

export interface FormFieldContextValue {
	id: string;
}

export const FormFieldContext = createContext<FormFieldContextValue | null>(
	null,
);

export function useFormFieldId(): FormFieldContextValue {
	const context = useContext(FormFieldContext);
	const fallbackId = useId();
	if (context === null) {
		return { id: fallbackId };
	}
	return context;
}
