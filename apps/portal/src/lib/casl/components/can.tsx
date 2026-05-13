'use client';

import type { Consumer } from 'react';

import { createContextualCan } from '@casl/react';

import { AppAbility } from '@manage-easy.erp/auth';
import { AbilityContext } from './ability.provider';

// biome-ignore lint: reason
export default createContextualCan(
	AbilityContext.Consumer as Consumer<AppAbility>,
);
