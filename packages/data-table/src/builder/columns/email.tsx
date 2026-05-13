import { Link } from '@gravity-ui/uikit';

import { BaseColumn } from '../base-column';

export function EmailColumn({ value }: { value?: string | null }) {
	return (
		<BaseColumn
			value={value}
			renderValue={(email) => <Link href={`mailto:${email}`}>{email}</Link>}
		/>
	);
}
