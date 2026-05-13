BigInt.prototype.toJSON = function () {
	return Number(this.toString());
};

Date.prototype.addDays = function (days) {
	const date = new Date(this.valueOf());
	date.setDate(date.getDate() + days);
	return date;
};

declare global {
	interface BigInt {
		toJSON(): number;
	}

	interface Date {
		addDays(days: number): Date;
	}
}

export {};
