import type { CreateUserDto } from '../CreateUserDto';
import type { UserEntity } from '../UserEntity';

export type CreateUser201 = UserEntity;
export type CreateUserMutationRequest = CreateUserDto;
export type CreateUserMutationResponse = UserEntity;
export type CreateUserMutation = {
	Response: CreateUserMutationResponse;
	Request: CreateUserMutationRequest;
};
