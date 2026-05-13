import { Link } from '@gravity-ui/uikit';

import { BaseColumn } from '../base-column';

export function UrlColumn({ value }: { value?: string | null }) {
	return (
		<BaseColumn
			value={value}
			renderValue={(link) => (
				<Link target="_blank" href={link}>
					{link}
				</Link>
			)}
		/>
	);
}
