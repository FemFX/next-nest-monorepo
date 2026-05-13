import { Options as HashOptions, hash, verify } from '@node-rs/argon2';
import { zxcvbn, zxcvbnOptions } from '@zxcvbn-ts/core';
import zxcvbnCommonPackage from '@zxcvbn-ts/language-common';
import zxcvbnEnPackage from '@zxcvbn-ts/language-en';

const options = {
	translations: zxcvbnEnPackage.translations,
	graphs: zxcvbnCommonPackage.adjacencyGraphs,
	dictionary: {
		...zxcvbnCommonPackage.dictionary,
		...zxcvbnEnPackage.dictionary,
	},
};

zxcvbnOptions.setOptions(options);

import { sha1 } from '../hash';

export async function checkPasswordLeak(password: string): Promise<boolean> {
	const hashedPassword = sha1(password);

	const prefix = hashedPassword.slice(0, 5);
	const suffix = hashedPassword.slice(5).toUpperCase();
	const response = await fetch(
		`https://api.pwnedpasswords.com/range/${prefix}`,
	);
	const text = await response.text();

	return text.includes(suffix);
}

export async function checkPasswordStrength(password: string) {
	const result = zxcvbn(password);
	return result.score >= 2;
}

const passwordHashOptions: HashOptions = {
	memoryCost: 19456,
	timeCost: 2,
	outputLen: 32,
	parallelism: 1,
};

export async function verifyPasswordHash(password: string, hash: string) {
	return verify(hash, password, passwordHashOptions);
}

export async function hashPassword(password: string) {
	return hash(password, passwordHashOptions);
}
