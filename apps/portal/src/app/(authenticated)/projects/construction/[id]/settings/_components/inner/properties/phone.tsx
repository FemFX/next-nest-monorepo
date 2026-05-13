import { Link } from '@gravity-ui/uikit';
import { EmptyColumnSymbol } from '@manage-easy/data-table';
import { formatPhoneNumber } from '@manage-easy/utils';

export function ProjectPhoneProperty({
	phone,
}: {
	phone?: string | null;
}) {
	if (!phone) {
		return EmptyColumnSymbol;
	}

	return <Link href={`tel:${phone}`}>{formatPhoneNumber(phone)}</Link>;
}
