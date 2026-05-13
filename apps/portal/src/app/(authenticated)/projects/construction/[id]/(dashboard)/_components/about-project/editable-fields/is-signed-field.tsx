import { type ReactNode, useState } from 'react';

import type { ProjectEntity } from '@manage-easy/sdk/types';

import { Checkbox } from '@gravity-ui/uikit';
import { ProjectEditableField } from './_base';

export function IsSignedField({
	title,
	name,
	project,
	content,
	disabled,
}: {
	title: string;
	name: 'isContractSigned';
	project: NonNullable<ProjectEntity>;
	content?: ReactNode;
	disabled: boolean;
}) {
	const [value, setValue] = useState(project[name]);

	return (
		<ProjectEditableField
			title={title}
			field={content ?? project[name]}
			project={project}
			values={{ [name]: value }}
		>
			<Checkbox
				name={name}
				size="l"
				defaultChecked={value}
				onUpdate={(e) => setValue(e)}
				disabled={disabled}
			/>
		</ProjectEditableField>
	);
}
