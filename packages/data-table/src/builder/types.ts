// biome-ignore lint: reason
export type DataTableColumnProps<T, U = any> = {
	value: T;
	data?: U;
};
export type DataTableColumnOptionalProps<T> = {
	value?: T | null;
};
