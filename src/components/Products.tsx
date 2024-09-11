import React, { Fragment, useState } from "react";
import useProducts from "../hooks/useProducts";
import Spinner from "./Spinner";
import Alert from "./Alert";

const Products = () => {
	const [page, setPage] = useState(1);
	const pageSize = 8;
	const { data: products, error, isLoading } = useProducts({ page, pageSize });

	if (isLoading) return <Spinner />;

	if (error) return <Alert>{error.message}</Alert>;

	return (
		<div style={{ margin: "5rem" }}>
			<div className='grid'>
				{products?.map((product) => (
					<div
						className='card'
						style={{ width: "18rem" }}
						key={product.id}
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
			<button
				className='btn btn-primary me-3 mt-3'
				onClick={() => setPage(page - 1)}
			>
				Previous
			</button>

			<button
				className='btn btn-primary mt-3'
				onClick={() => setPage(page + 1)}
			>
				next
			</button>
		</div>
	);
};

export default Products;
