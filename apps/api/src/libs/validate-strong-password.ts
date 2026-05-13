import { checkPasswordLeak, checkPasswordStrength } from './auth/password';

export async function validateStrongPassword(value: string) {
	if (value.length < 8 || value.length > 256) {
		return false;
	}
	const strongPassword = await checkPasswordStrength(value);
	if (!strongPassword) {
		return false;
	}
	if (
		process.env.FEATURE_FLAG_HAVE_I_BEEN_PWNED_CHECK_ENABLED?.toString() ===
		'true'
	) {
		try {
			const isLeaked = await checkPasswordLeak(value);
			if (isLeaked) {
				return false;
			}
		} catch {
			return false;
		}
	}

	return true;
}
