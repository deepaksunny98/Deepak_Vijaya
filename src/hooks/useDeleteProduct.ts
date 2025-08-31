import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import productService, { Products } from "../services/productService";
import { CACHE_KEY_PRODUCTS } from "../Constant";
import useProductQueryStore from "../store";

interface AddproductContext {
	previousTodos: Products[];
}

const useDeleteProduct = () => {
	const queryClient = useQueryClient();
	const store = useProductQueryStore();

	return useMutation<Products, Error, Products, AddproductContext>({
		mutationFn: (product) => productService.delete(product.id),

		onSuccess: (deletedProduct, newDeletedProduct) => {
			//  Approach 1: invalidating cache to get updated list
			// queryClient.invalidateQueries({
			// 	queryKey: ["todos"],
			// });
			// Approach 2: updating data in cache
			queryClient.setQueryData<Products[]>(
				[CACHE_KEY_PRODUCTS, store.productQuery],
				(products) => {
					console.log("---------", products);

					return products?.filter((p) => p.id !== deletedProduct.id);
				}
			);
		},
	});
};

export default useDeleteProduct;
