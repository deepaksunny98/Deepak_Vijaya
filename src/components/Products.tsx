import React from "react";
import useProducts from "../hooks/useProducts";
import Spinner from "./Spinner";
import Alert from "./Alert";

const Products = () => {
	const { data: products, error, isLoading } = useProducts();

	if (isLoading) return <Spinner />;

	if (error) return <Alert>{error.message}</Alert>;

	console.log(products);

	return (
		<div
			className='grid'
			style={{ margin: "5rem" }}
		>
			{products?.map((product) => (
				<div
					className='card'
					style={{ width: "18rem" }}
				>
					<img
						src={product.image}
						className='card-img-top'
						alt=''
					/>
					<div className='card-body'>
						<h5 className='card-title'>{product.title}</h5>
						<p className='card-text'>{product.description}</p>
					</div>
				</div>
			))}
		</div>
	);
};

export default Products;
