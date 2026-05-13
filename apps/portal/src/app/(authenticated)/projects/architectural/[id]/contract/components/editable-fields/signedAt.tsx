import { useState } from 'react';

import { DatePicker } from '@gravity-ui/date-components';
import { dateTime } from '@gravity-ui/date-utils';
import type { ArchitecturalProjectEntity } from '@manage-easy/sdk/types';

import { formatDateDefault } from '@manage-easy/utils';
import { ProjectEditableField } from './_base';

export function SignedAtField({
	project,
	title,
}: {
	title: string;
	project: NonNullable<ArchitecturalProjectEntity>;
}) {
	const [value, setValue] = useState<Date | null>(
		project.contractSignedDate ? new Date(project.contractSignedDate) : null,
	);

	return (
		<ProjectEditableField
			title={title}
			project={project}
			field={
				project.contractSignedDate
					? formatDateDefault(project.contractSignedDate)
					: undefined
			}
			values={{ contractSignedDate: value }}
		>
			<DatePicker
				name="signedAt"
				size="l"
				value={value ? dateTime({ input: value }) : null}
				onUpdate={(e) => setValue(e?.toDate() ?? null)}
			/>
		</ProjectEditableField>
	);
}
