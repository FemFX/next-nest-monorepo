import { type ReactNode, useState } from 'react';

import { TextInput } from '@gravity-ui/uikit';
import type { ProjectEntity } from '@manage-easy/sdk/types';

import { ProjectEditableField } from './_base';

function getValue(
	name: 'cadastralNumber',
	project: NonNullable<ProjectEntity>,
) {
	return project[name];
}

export function ProjectTextField({
	title,
	name,
	project,
	content,
}: {
	title: string;
	name: 'cadastralNumber';
	project: NonNullable<ProjectEntity>;
	content?: ReactNode;
}) {
	const [value, setValue] = useState(getValue(name, project));

	return (
		<ProjectEditableField
			title={title}
			field={content ?? getValue(name, project)}
			project={project}
			values={{ [name]: value }}
		>
			<TextInput
				name={name}
				size="l"
				value={value}
				onUpdate={(e) => setValue(e)}
			/>
		</ProjectEditableField>
	);
}
