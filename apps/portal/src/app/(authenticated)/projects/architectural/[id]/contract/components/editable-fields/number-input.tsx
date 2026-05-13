import { type ReactNode, useState } from 'react';

import type { ArchitecturalProjectEntity } from '@manage-easy/sdk/types';
import { NumberInput } from '@manage-easy/ui';

import { ProjectEditableField } from './_base';

export function ProjectNumberField({
	title,
	name,
	project,
	content,
	priceFormat,
}: {
	title: string;
	name: 'contractAmount';
	project: NonNullable<ArchitecturalProjectEntity>;
	content?: ReactNode;
	priceFormat?: boolean;
}) {
	const [value, setValue] = useState(project[name]);

	return (
		<ProjectEditableField
			title={title}
			field={content ?? project[name]}
			project={project}
			values={{ [name]: value }}
		>
			<NumberInput
				name={name}
				size="l"
				defaultValue={value}
				onUpdate={(e) => setValue(Number(e))}
				hideControls
				priceFormat={priceFormat}
			/>
		</ProjectEditableField>
	);
}
