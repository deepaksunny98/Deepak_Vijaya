import { useQuery } from "@tanstack/react-query";
import { CACHE_KEY_PRODUCTS } from "../Constant";
import productService, { Products } from "../services/productService";

const useTodos = () => {
	return useQuery<Products[], Error>({
		queryKey: CACHE_KEY_PRODUCTS,
		queryFn: () => productService.getAll(),
		staleTime: 10 * 1000,
	});
};

export default useTodos;
