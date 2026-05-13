import client from '@manage-easy/sdk/client';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';

export function useSignOut() {
	const router = useRouter();
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: async () => {
			const res = await client({
				method: 'post',
				url: '/api/auth/sign-out',
			});
			return res.data;
		},
		onSuccess: async () => {
			queryClient.removeQueries();
			router.push('/');
		},
	});
}
