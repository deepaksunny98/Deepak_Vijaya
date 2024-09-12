import { useQuery } from "@tanstack/react-query";
import { CACHE_KEY_CATEGORIES } from "../Constant";
import categoryService, { Categories } from "../services/categoryService";

const useCategories = () => {
	return useQuery<Categories[], Error>({
		queryKey: [CACHE_KEY_CATEGORIES],
		queryFn: () => categoryService.getAll(),
		staleTime: 10 * 1000,
	});
};

export default useCategories;
