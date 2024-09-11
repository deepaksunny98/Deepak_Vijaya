import APIClient from "./apiClient";

export interface Products {
	id: number;
	title: string;
	price: string;
	category: string;
	description: string;
	image: string;
}
export default new APIClient<Products>("/products");
