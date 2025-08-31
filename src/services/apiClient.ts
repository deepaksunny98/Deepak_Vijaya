import axios, { AxiosProxyConfig, AxiosRequestConfig } from "axios";

const axiosInstance = axios.create({
	baseURL: "https://fakestoreapi.com",
});

class APIClient<T> {
	endpoint: string;
	constructor(endpoint: string) {
		this.endpoint = endpoint;
	}

	getAll = (config?: AxiosRequestConfig) => {
		return axiosInstance
			.get<T[]>(this.endpoint, config)
			.then((res) => res.data);
	};

	post = (data: T) => {
		return axiosInstance.post<T>(this.endpoint, data).then((res) => res.data);
	};

	delete = (id: number) => {
		return axiosInstance
			.delete<T>(this.endpoint + "/" + id)
			.then((res) => res.data);
	};
}

export default APIClient;
