'use client';

import { useState } from 'react';

import { Magnifier } from '@gravity-ui/icons';
import { Button, Icon, TextInput } from '@gravity-ui/uikit';
import { useClickOutside } from '@mantine/hooks';
import { useQueryState } from 'nuqs';

export function ShortNavBarSearch() {
	const [query, setQuery] = useQueryState('query', {
		throttleMs: 300,
		clearOnDefault: true,
		defaultValue: '',
	});

	const [isExpanded, setIsExpanded] = useState(!!query);

	const inputRef = useClickOutside(() => {
		if (!query) {
			setIsExpanded(false);
		}
	});

	const handleExpand = () => {
		if (!isExpanded) {
			setIsExpanded(true);
			setTimeout(() => {
				inputRef.current?.focus();
			}, 300);
		} else {
			setIsExpanded(false);
		}
	};

	const handleCollapse = () => {
		if (query === '') {
			setIsExpanded(false);
		}
	};

	return (
		<div className="flex items-center space-x-2">
			<div
				className={`relative flex items-center transition-all duration-300 ${
					isExpanded ? 'w-64' : 'w-[46px]'
				}`}
			>
				<TextInput
					controlRef={inputRef}
					hasClear
					style={{
						'--_--border-radius': '32px',
						width: isExpanded ? undefined : '38px',
					}}
					pin="round-round"
					className={`transition-all duration-300 ease-in-out${
						isExpanded ? 'w-full opacity-100' : 'opacity-100'
					} focus:outline-hidden`}
					placeholder="Поиск"
					size="l"
					value={query ?? undefined}
					startContent={
						<Button
							size="l"
							view="flat-secondary"
							onClick={handleExpand}
							className="ml-[-3px] cursor-pointer"
						>
							<Icon data={Magnifier} size={16} />
						</Button>
					}
					onUpdate={setQuery}
					onBlur={handleCollapse}
				/>
			</div>
		</div>
	);
}
