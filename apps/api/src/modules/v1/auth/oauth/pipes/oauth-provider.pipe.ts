import { Injectable, NotFoundException, PipeTransform } from '@nestjs/common';
import { OAuthProvider } from '@prisma/client';

export enum PathOAuthProvider {
	Yandex = 'yandex',
}

export const pathToOAuthProvider: Record<PathOAuthProvider, OAuthProvider> = {
	[PathOAuthProvider.Yandex]: OAuthProvider.Yandex,
};

@Injectable()
export class OAuthProviderPipe implements PipeTransform {
	transform(value: never) {
		if (!(value in pathToOAuthProvider)) {
			throw new NotFoundException();
		}

		return pathToOAuthProvider[value as PathOAuthProvider];
	}
}
export function transformOAuthProvider(
	value: PathOAuthProvider,
): OAuthProvider {
	if (!(value in pathToOAuthProvider)) {
		throw new NotFoundException();
	}

	return pathToOAuthProvider[value as PathOAuthProvider];
}
