import { TimeSpan } from 'src/libs/time-span';

export const sessionCookieName = 'auth_session';
export const sessionExpiresIn = new TimeSpan(30, 'd');
