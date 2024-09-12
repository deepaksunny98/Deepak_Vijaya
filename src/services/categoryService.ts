import APIClient from "./apiClient";

export type Categories = string;

export default new APIClient<Categories>("/products/categories");
