import { Link } from '@gravity-ui/uikit';
import { formatPhoneNumber } from '@manage-easy/utils';

import { BaseColumn } from '../base-column';

export function PhoneColumn({ value }: { value?: string | null }) {
	return (
		<BaseColumn
			value={value}
			renderValue={(phone) => (
				<Link href={`tel:${phone}`}>{formatPhoneNumber(phone)}</Link>
			)}
		/>
	);
}
