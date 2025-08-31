import { create } from "zustand";
import { mountStoreDevtool } from "simple-zustand-devtools";

interface ProductQuery {
	sortOrder?: string;
	category?: string;
}

interface ProductQueryStore {
	productQuery: ProductQuery;
	setCategory: (category: string) => void;
	setSortOrder: (sortOrder: string) => void;
}

const useProductQueryStore = create<ProductQueryStore>((set) => ({
	productQuery: { category: "" },
	setCategory: (category) =>
		set((store) => ({
			productQuery: { ...store.productQuery, category },
		})),
	setSortOrder: (sortOrder) =>
		set((store) => ({
			productQuery: { ...store.productQuery, sortOrder },
		})),
}));

if (process.env.NODE_ENV === "development")
	mountStoreDevtool("product store", useProductQueryStore);

export default useProductQueryStore;
