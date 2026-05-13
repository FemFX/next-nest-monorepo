'use client';

import { Magnifier } from '@gravity-ui/icons';
import { Button, Icon, TextInput } from '@gravity-ui/uikit';
import { useQueryState } from 'nuqs';

export function ProjectEstimateSearch() {
	const [query, setQuery] = useQueryState('query', {
		throttleMs: 300,
		clearOnDefault: true,
		defaultValue: '',
	});

	return (
		<TextInput
			onUpdate={setQuery}
			size="l"
			value={query}
			placeholder="Поиск по наименованию"
			className="min-w-[250px]"
			startContent={
				<Button size="l" view="flat-secondary">
					<Icon data={Magnifier} size={16} />
				</Button>
			}
		/>
	);
}
