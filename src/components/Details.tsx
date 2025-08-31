import React from "react";
import Spinner from "./Spinner";
import useProducts from "../hooks/useProducts";
import Alert from "./Alert";
import useDeleteProduct from "../hooks/useDeleteProduct";
import { Products } from "../services/productService";
import Dropdown from "./Dropdown";
import useCategories from "../hooks/useCategories";
import useProductQueryStore from "../store";
import useCategorieProducts from "../hooks/useCategoryProduct";
import { log } from "console";

const Details = () => {
	const store = useProductQueryStore();

	const category = store.productQuery.category;

	const {
		data: details,
		error,
		isLoading,
	} = category
		? useCategorieProducts(category, store.productQuery)
		: useProducts(store.productQuery);

	const { data: categories } = useCategories();
	const deleteProduct = useDeleteProduct();
	const sorting = ["Ascending", "Decending"];

	const handleDelete = (product: Products) => {
		deleteProduct.mutate(product);
	};

	const handleCategory = (value: string) => {
		console.log(value);
		store.setCategory(value);
	};
	const handleSorting = (value: string) => {
		const sort = value === "Decending" ? "desc" : "asc";
		store.setSortOrder(sort);
	};

	if (isLoading) return <Spinner />;

	if (error) return <Alert>{error.message}</Alert>;

	if (details?.length === 0) return <p>No products available</p>;
	return (
		<div className='container'>
			<Dropdown
				data={categories}
				onSelect={handleCategory}
			/>
			<Dropdown
				data={sorting}
				onSelect={handleSorting}
			/>
			<table className='table  mt-3'>
				<thead>
					<tr>
						<th>Title</th>
						<th>Price</th>
						<th>Category</th>
						<th></th>
					</tr>
				</thead>
				<tbody>
					{details?.map((detail) => (
						<tr key={detail.id}>
							<td>{detail.title}</td>
							<td>{detail.price}</td>
							<td>{detail.category}</td>
							<td>
								<button
									className='btn btn-danger'
									onClick={() => handleDelete(detail)}
								>
									Delete
								</button>
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
};

export default Details;
