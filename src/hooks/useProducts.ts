import { useQuery } from "@tanstack/react-query";
import { CACHE_KEY_PRODUCTS } from "../Constant";
import productService, { Products } from "../services/productService";

interface Query {
	page: number;
	pageSize: number;
}

const useTodos = (query: Query) => {
	return useQuery<Products[], Error>({
		queryKey: [CACHE_KEY_PRODUCTS, query],
		queryFn: () =>
			productService.getAll({
				params: {
					start: (query.page - 1) * query.pageSize,
					limit: query.pageSize,
				},
			}),
		staleTime: 10 * 1000,
	});
};

export default useTodos;
