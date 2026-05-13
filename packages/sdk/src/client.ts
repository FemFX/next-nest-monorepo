import {
	AxiosError,
	type AxiosProgressEvent,
	type AxiosRequestConfig,
	type AxiosResponse,
} from 'axios';
import axios from 'axios';

import qs from 'qs';
import { getAuthCookie } from './get-auth-cookie';

/**
 * Subset of AxiosRequestConfig
 */
export type RequestConfig<TData = unknown> = {
	url?: string;
	method: 'get' | 'put' | 'patch' | 'post' | 'delete';
	params?: unknown;
	data?: TData;
	baseURL?: string;
	responseType?:
		| 'arraybuffer'
		| 'blob'
		| 'document'
		| 'json'
		| 'text'
		| 'stream';
	signal?: AbortSignal;
	headers?: AxiosRequestConfig['headers'];
	onUploadProgress?: (progressEvent: AxiosProgressEvent) => void;
	timeout?: number;
};
/**
 * Subset of AxiosResponse
 */
export type ResponseConfig<TData = unknown> = {
	data: TData;
	status: number;
	statusText: string;
	headers?: AxiosResponse['headers'];
};

export const axiosInstance = axios.create({
	baseURL: process.env.NEXT_PUBLIC_API_URL || process.env.API_URL,
	withCredentials: true,
	headers: {
		'Content-Type': 'application/json',
		Accept: 'application/json',
	},
	timeout: 10000,
	paramsSerializer: {
		serialize: (params) => qs.stringify(params, { arrayFormat: 'comma' }),
	},
});

axiosInstance.interceptors.request.use(async (config) => {
	const token = await getAuthCookie();
	if (token) {
		config.headers.Authorization = `Bearer ${token}`;
	}

	return config;
});

export const axiosClient = async <
	TData,
	TError = unknown,
	TVariables = unknown,
>(
	config: RequestConfig<TVariables>,
): Promise<ResponseConfig<TData>> => {
	return axiosInstance
		.request<TData, ResponseConfig<TData>>({ ...config, withCredentials: true })
		.catch((e: AxiosError<TError>) => {
			throw e;
		});
};

export { AxiosError };

export default axiosClient;
