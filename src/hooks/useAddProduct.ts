import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import productService, { Products } from "../services/productService";
import { CACHE_KEY_PRODUCTS } from "../Constant";

interface AddproductContext {
	previousTodos: Products[];
}

const useAddProduct = () => {
	const queryClient = useQueryClient();

	return useMutation<Products, Error, Products, AddproductContext>({
		mutationFn: (product) => productService.post(product),

		onSuccess: (savedProduct, newProduct) => {
			//  Approach 1: invalidating cache to get updated list
			// queryClient.invalidateQueries({
			// 	queryKey: ["todos"],
			// });

			// Approach 2: updating data in cache
			queryClient.setQueryData<Products[]>([CACHE_KEY_PRODUCTS], (products) => [
				savedProduct,
				...(products || []),
			]);
		},
	});
};

export default useAddProduct;
