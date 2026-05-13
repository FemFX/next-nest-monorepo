import type { ReactNode } from 'react';

import { cn } from '@manage-easy/cn';

import {
	NavBarBottomLeft,
	NavBarBottomRight,
	NavBarBottomSection,
	NavBarContainer,
	NavBarSearchWrapper,
	NavBarTitle,
	NavBarTopLeft,
	NavBarTopRight,
	NavBarTopSection,
} from './atoms';
import { NavBarSearch, NavBarSort, NavBarTabs } from './atoms-client';
import { ShortNavBarSearch } from './short-search-input';
import type { ViewSwitcherItemKey } from './view-switcher';
import { ViewSwitcher } from './view-switcher/view-switcher';

export interface HeaderNavBarProps {
	title: ReactNode;
	top?: {
		viewSwitcher?: ViewSwitcherItemKey[];
		left?: ReactNode;
		right?: ReactNode;
		search?: boolean;
	};
	tabs?: {
		active: string;
		items: { pathname: string; title: string }[];
	};
	tabsSlot?: ReactNode;
	bottom?: {
		search?: boolean;
		sort?: boolean;
		left?: ReactNode;
		right?: ReactNode;
	};
}

export function HeaderNavBar({
	title,
	tabs,
	tabsSlot,
	top,
	bottom,
}: HeaderNavBarProps) {
	return (
		<NavBarContainer className={!tabs && !tabsSlot ? undefined : 'pb-[12px]'}>
			<div
				className={cn('flex flex-col', {
					'gap-[12px]': !tabs && !tabsSlot,
					'gap-[4px]': !!tabs || !!tabsSlot,
				})}
			>
				<NavBarTopSection>
					<NavBarTopLeft>
						<NavBarTitle>{title}</NavBarTitle>
						{top?.search && <ShortNavBarSearch />}
						{top?.left}
					</NavBarTopLeft>
					{typeof top?.right !== 'undefined' ||
					typeof top?.viewSwitcher !== 'undefined' ? (
						<NavBarTopRight>
							{!bottom && top.viewSwitcher ? (
								<ViewSwitcher views={top.viewSwitcher} />
							) : null}
							{top.right}
						</NavBarTopRight>
					) : null}
				</NavBarTopSection>
				{tabsSlot}
				{tabs ? <NavBarTabs active={tabs.active} items={tabs.items} /> : null}
			</div>
			{bottom ? (
				<NavBarBottomSection>
					<NavBarBottomLeft>
						{bottom.search === true || bottom.sort === true ? (
							<NavBarSearchWrapper>
								{bottom.search ? <NavBarSearch /> : null}
								{bottom.sort ? <NavBarSort /> : null}
							</NavBarSearchWrapper>
						) : null}
						{bottom.left}
					</NavBarBottomLeft>
					<NavBarBottomRight>
						{bottom.right}
						{top?.viewSwitcher ? (
							<ViewSwitcher views={top.viewSwitcher} />
						) : null}
					</NavBarBottomRight>
				</NavBarBottomSection>
			) : null}
		</NavBarContainer>
	);
}

export * from './view-switcher';
