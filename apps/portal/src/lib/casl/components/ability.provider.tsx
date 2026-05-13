'use client';

import React, { type PropsWithChildren, createContext, useMemo } from 'react';

import { AppAbility, defineAbilityFor } from '@manage-easy.erp/auth';
import type { SessionUserEntity } from '@manage-easy/sdk/types';

export const AbilityContext = createContext<AppAbility | null>(null);

export const AbilityProvider = ({
	children,
	user,
}: PropsWithChildren<{ user: SessionUserEntity | null }>) => {
	const ability = useMemo(
		() => defineAbilityFor(user ? { id: user.id, role: user.role } : null),
		[user],
	);

	return <AbilityContext value={ability}>{children}</AbilityContext>;
};

export function useAbility() {
	const context = React.use(AbilityContext);
	if (!context) {
		throw new Error('useAbility must be used within an AbilityProvider');
	}
	return context;
}
