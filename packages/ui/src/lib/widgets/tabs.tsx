'use client';

import type { ReactNode, RefObject } from 'react';
import { useEffect, useRef, useState } from 'react';

import { Text } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import { For } from '@manage-easy/gravity-ui-extended';
import {
	type AnimationPlaybackControls,
	animate,
	motion,
	useScroll,
	useTransform,
} from 'framer-motion';

export function TabsWidget({
	tabs,
}: {
	tabs: {
		id: string;
		label: string;
		counter?: number;
		children: ReactNode;
	}[];
}) {
	const [selectedKey, setSelectedKey] = useState(tabs[0]?.id);
	const [tabElements, setTabElements] = useState<HTMLDivElement[]>([]);

	const tabListRef = useRef<HTMLDivElement | null>(null);
	const tabPanelsRef = useRef<HTMLDivElement | null>(null);
	const animationRef = useRef<AnimationPlaybackControls | null>(null);

	const { scrollXProgress } = useScroll({
		container: tabPanelsRef as RefObject<HTMLDivElement>,
	});

	const getIndex = (x: number) =>
		Math.max(0, Math.floor((tabElements.length - 1) * x));

	const transform = (x: number, property: 'offsetLeft' | 'offsetWidth') => {
		if (!tabElements.length) return 0;

		const index = getIndex(x);

		const next = tabElements[index + 1];
		const current = tabElements[index];
		if (!next || !current) {
			return current ? current[property] : 0;
		}

		const difference =
			index < tabElements.length - 1
				? next[property] - current[property]
				: current.offsetWidth;

		const percent = (tabElements.length - 1) * x - index;

		const value = current[property] + difference * percent;

		return value || 0.1;
	};

	const x = useTransform(scrollXProgress, (x) => transform(x, 'offsetLeft'));
	const width = useTransform(scrollXProgress, (x) =>
		transform(x, 'offsetWidth'),
	);

	useEffect(() => {
		if (tabElements.length === 0) {
			const tabs =
				tabListRef.current?.querySelectorAll<HTMLDivElement>('[role=tab]');
			if (tabs) {
				setTabElements(Array.from(tabs));
			}
		}
	}, [tabElements]);

	// useMotionValueEvent(scrollXProgress, 'change', (x) => {
	// 	if (animationRef.current || !tabElements.length) return;
	// 	const t = tabs[getIndex(x)];
	// 	if (t) {
	// 		setSelectedKey(t.id);
	// 	}
	// });

	const onSelectionChange = (selectedKey: string) => {
		setSelectedKey(selectedKey);

		if (scrollXProgress.getVelocity() && !animationRef.current) {
			return;
		}

		const tabPanel = tabPanelsRef.current;
		if (!tabPanel) return;
		const index = tabs.findIndex((tab) => tab.id === selectedKey);
		animationRef.current?.stop();
		animationRef.current = animate(
			tabPanel.scrollLeft,
			tabPanel.scrollWidth * (index / tabs.length),
			{
				type: 'spring',
				bounce: 0.2,
				duration: 0.6,
				onUpdate: (v) => {
					tabPanel.scrollLeft = v;
				},
				onPlay: () => {
					tabPanel.style.scrollSnapType = 'none';
				},
				onComplete: () => {
					tabPanel.style.scrollSnapType = '';
					animationRef.current = null;
				},
			},
		);
	};

	return (
		<div
			className="size-full rounded-[10px] bg-white"
			data-orientation="horizontal"
		>
			<div className="relative overflow-hidden rounded-t-[10px] bg-black/10">
				<div
					ref={tabListRef}
					aria-orientation="horizontal"
					className="relative z-100 flex h-[45px] items-center"
					role="tablist"
				>
					{tabs.map((tab) => {
						const isSelected = tab.id === selectedKey;
						return (
							<div
								key={tab.id}
								aria-controls={`${tab.id}-tabpanel`}
								aria-selected={isSelected}
								role="tab"
								tabIndex={isSelected ? 0 : -1}
								className={cn(
									'z-100 flex size-full touch-none select-none items-center justify-center gap-[8px] px-[20px] py-[9px] outline-hidden transition',
									{
										'cursor-pointer': !isSelected,
									},
								)}
								onClick={
									isSelected ? undefined : () => onSelectionChange(tab.id)
								}
								onKeyDown={
									isSelected ? undefined : () => onSelectionChange(tab.id)
								}
							>
								<Text className="font-medium!" variant="body-2">
									{tab.label}
								</Text>
								{typeof tab.counter !== 'undefined' && (
									<Text
										variant="body-2"
										className={cn('font-medium!', {
											'text-[#4A71D6]!': isSelected,
											'text-black/30!': !isSelected,
										})}
									>
										{tab.counter}
									</Text>
								)}
							</div>
						);
					})}
				</div>
				<motion.span
					className="absolute inset-0 z-10 bg-white"
					style={{ x, width }}
				/>
			</div>
			<div
				ref={tabPanelsRef}
				className="no-scrollbar flex snap-x snap-mandatory overflow-auto"
			>
				<For each={tabs}>
					{(tab) => (
						<div
							key={`${tab.id}-tabpanel`}
							className="box-border w-full shrink-0 snap-start overflow-hidden outline-hidden"
							id={`${tab.id}-tabpanel`}
						>
							{tab.children}
						</div>
					)}
				</For>
			</div>
		</div>
	);
}
