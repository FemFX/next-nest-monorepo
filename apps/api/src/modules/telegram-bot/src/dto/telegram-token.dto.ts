import { Type } from '@sinclair/typebox';

// export class TelegramTokenDto {
// 	token: string;

// 	constructor(token: string) {
// 		this.token = token;
// 	}
// }
export const TelegramTokenDto = Type.Object({
	token: Type.String(),
});
