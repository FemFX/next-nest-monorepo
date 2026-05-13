export type DifferenceCreate = {
	type: 'CREATE';
	path: (string | number)[];
	// biome-ignore lint: reason
	value: any;
};

export type DifferenceRemove = {
	type: 'REMOVE';
	path: (string | number)[];
	// biome-ignore lint: reason
	oldValue: any;
};

export type DifferenceChange = {
	type: 'CHANGE';
	path: (string | number)[];
	// biome-ignore lint: reason
	value: any;
	// biome-ignore lint: reason
	oldValue: any;
};

export type Difference = DifferenceCreate | DifferenceRemove | DifferenceChange;
