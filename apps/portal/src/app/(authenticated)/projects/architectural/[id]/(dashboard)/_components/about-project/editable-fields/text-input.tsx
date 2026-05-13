import { type ReactNode, useState } from 'react';

import { TextInput } from '@gravity-ui/uikit';
import type { ArchitecturalProjectEntity } from '@manage-easy/sdk/types';

import { ArchitecturalProjectEditableField } from './_base';

function getValue(
	name: 'title',
	project: NonNullable<ArchitecturalProjectEntity>,
) {
	return project[name];
}

export function ArchitecturalProjectTextField({
	title,
	name,
	project,
	content,
}: {
	title: string;
	name: 'title';
	project: NonNullable<ArchitecturalProjectEntity>;
	content?: ReactNode;
}) {
	const [value, setValue] = useState(getValue(name, project));

	return (
		<ArchitecturalProjectEditableField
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
		</ArchitecturalProjectEditableField>
	);
}
