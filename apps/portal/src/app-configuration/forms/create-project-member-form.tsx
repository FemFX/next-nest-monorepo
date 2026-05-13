import { Form, zodResolver } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import { useCreateProjectMember } from '@manage-easy/sdk/hooks/projectMembers';
import type { CreateProjectMemberDto } from '@manage-easy/sdk/types';
import { createProjectMemberDtoSchema } from '@manage-easy/sdk/zod';

import { UsersList } from '@/app-configuration/lists/users-list';

export function CreateProjectMemberForm({
	projectId,
	onSuccess,
}: {
	projectId: number;
	onSuccess?: () => void;
}) {
	const form = useForm<CreateProjectMemberDto>({
		resolver: zodResolver(createProjectMemberDtoSchema),
		mode: 'onChange',
		defaultValues: {
			userId: undefined,
		},
	});

	const { mutateAsync: createProjectMember } = useCreateProjectMember({
		mutation: {
			onSuccess: async () => {
				form.reset();
				onSuccess?.();
			},
		},
	});

	return (
		<Form
			className="w-full"
			form={form}
			onSubmit={form.handleSubmit((data) =>
				createProjectMember({ projectId, data }),
			)}
		>
			<UsersList
				projectId={projectId}
				name="userId"
				control={form.control}
				onSubmit={form.handleSubmit((data) =>
					createProjectMember({ projectId, data }),
				)}
			/>
			{/*<FormField required label="Пользователь" className="overflow-hidden">*/}
			{/*  <UserSelect*/}
			{/*    projectId={projectId}*/}
			{/*    numberValue*/}
			{/*    control={form.control}*/}
			{/*    name="userId"*/}
			{/*    width="max"*/}
			{/*  />*/}
			{/*</FormField>*/}
		</Form>
	);
}
