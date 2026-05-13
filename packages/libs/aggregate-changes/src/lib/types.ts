export type AuditEvent = {
	diff: string; // <added> | <deleted>
	field: {
		id: string;
		display: string;
	};
};
