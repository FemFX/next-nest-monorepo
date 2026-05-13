import { countries } from './data';

export function codeToCountry(code: string) {
	return countries[code] || code;
}
