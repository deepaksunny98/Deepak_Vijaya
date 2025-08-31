import { useQuery } from "@tanstack/react-query";
import { CACHE_KEY_PRODUCTS } from "../Constant";
import categoruProductService from "../services/categoruProductService";
import { Products } from "../services/productService";

interface Query {
	sortOrder?: string;
	category?: string | boolean;
}

const useCategorieProducts = (category: string, query: Query) => {
	const categoryProduct = categoruProductService(category);
	return useQuery<Products[], Error>({
		queryKey: ["categorizedProducts", query],
		queryFn: () =>
			categoryProduct.getAll({
				params: {
					sort: query?.sortOrder || "",
				},
			}),
		staleTime: 10 * 1000,
	});
};

export default useCategorieProducts;
