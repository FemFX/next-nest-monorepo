import type { ReactNode } from 'react';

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
import type { ViewSwitcherItemKey } from './view-switcher';
import { ViewSwitcher } from './view-switcher/view-switcher';

export interface NavBarProps {
	title?: ReactNode;
	top?: {
		viewSwitcher?: ViewSwitcherItemKey[];
		left?: ReactNode;
		right?: ReactNode;
	};
	tabs?: {
		active: string;
		items: { pathname: string; title: string }[];
	};
	bottom?: {
		search?: boolean;
		sort?: boolean;
		left?: ReactNode;
		right?: ReactNode;
	};
}

export function NavBar({ title, tabs, top, bottom }: NavBarProps) {
	return (
		<NavBarContainer>
			<div className="flex flex-col gap-[12px]">
				<NavBarTopSection>
					<NavBarTopLeft>
						{title && <NavBarTitle>{title}</NavBarTitle>}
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
