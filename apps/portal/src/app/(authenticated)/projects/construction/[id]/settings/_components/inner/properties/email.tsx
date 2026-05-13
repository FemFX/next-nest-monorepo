import { Link } from '@gravity-ui/uikit';
import { EmptyColumnSymbol } from '@manage-easy/data-table';

export function ProjectEmailProperty({
	email,
}: {
	email?: string | null;
}) {
	if (!email) {
		return EmptyColumnSymbol;
	}

	return <Link href={`mailto:${email}`}>{email}</Link>;
}
