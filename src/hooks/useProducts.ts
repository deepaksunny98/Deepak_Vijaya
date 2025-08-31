import { useQuery } from "@tanstack/react-query";
import { CACHE_KEY_PRODUCTS } from "../Constant";
import productService, { Products } from "../services/productService";

interface Query {
	sortOrder?: string;
	category?: string | boolean;
}

const useProducts = (query?: Query) => {
	return useQuery<Products[], Error>({
		queryKey: query ? [CACHE_KEY_PRODUCTS, query] : [CACHE_KEY_PRODUCTS],
		queryFn: () =>
			productService.getAll({
				params: {
					sort: query?.sortOrder || "",
				},
			}),
		staleTime: 10 * 1000,
	});
};

export default useProducts;
