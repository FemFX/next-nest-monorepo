import { useMemo } from 'react';

import Fuse from 'fuse.js';

import { ContactListItem } from './contact-list-item';

export function ContactList({ query }: { query: string }) {
	const filteredData = useMemo(() => {
		const users = [] as { userId: number; fullName: string; avatar: string }[];

		if (query) {
			const options = {
				includeScore: true,
				keys: ['fullName'],
				isCaseSensitive: false,
				shouldSort: true,
				findAllMatches: true,
				threshold: 0.4,
			};
			const fuse = new Fuse(users, options);
			const result = fuse.search(query);
			return result.map((item) => item.item);
		}
		return users;
	}, [query]);

	return (
		<div className="duration-[0.3s] ease-[ease] pointer-events-auto flex h-full flex-col gap-2 overflow-x-hidden overflow-y-scroll px-[0.4375rem] py-2 transition-[scrollbar-color]">
			{filteredData.map((user) => (
				<ContactListItem
					key={user.userId}
					title={user.fullName}
					avatar={user.avatar}
				/>
			))}
		</div>
	);
}
