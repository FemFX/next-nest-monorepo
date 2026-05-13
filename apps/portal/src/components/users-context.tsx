'use client';

import { useGetUsers } from '@manage-easy/sdk/hooks/users';
import { UserEntity } from '@manage-easy/sdk/types';
import { ReactNode, createContext, useContext, useMemo } from 'react';

interface UsersContextProps {
	users: Record<string | number, UserEntity>;
	isLoading: boolean;
}

const UsersContext = createContext<UsersContextProps | undefined>({
	users: {},
	isLoading: true,
});

export const UsersProvider = ({ children }: { children: ReactNode }) => {
	const { data, isLoading } = useGetUsers();

	const usersMap = useMemo(
		() =>
			(data ?? []).reduce((map: Record<string | number, UserEntity>, user) => {
				map[user.id] = user;
				return map;
			}, {}),
		[data],
	);

	const value = useMemo(
		() => ({
			users: usersMap,
			isLoading,
		}),
		[usersMap, isLoading],
	);

	return (
		<UsersContext.Provider value={value}>{children}</UsersContext.Provider>
	);
};

export const useUsers = () => {
	const context = useContext(UsersContext);

	if (!context) {
		throw new Error('useUsers must be used within a UsersProvider');
	}

	return context;
};
