import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import useAddProduct from "../hooks/useAddProduct";
import Alert from "./Alert";
import useCategories from "../hooks/useCategories";
import Dropdown from "./Dropdown";
import { useNavigate } from "react-router-dom";

const schema = z.object({
	title: z.string().min(3, { message: "Title must be 3 characters" }),
	price: z.string().min(1, { message: "Price must be 1 characters" }),
	description: z
		.string()
		.min(3, { message: "Description must be 3 characters" }),
	image: z.string().min(4, { message: "Image URL" }),
	category: z.enum(
		["", "electronics", "jewelery", "men's clothing", "women's clothing"],
		{
			errorMap: () => ({ message: "Category is required." }),
		}
	),
});

type ProductFormData = z.infer<typeof schema>;

const Forms = () => {
	const {
		register,
		handleSubmit,
		control,
		reset,
		formState: { errors },
	} = useForm<ProductFormData>({ resolver: zodResolver(schema) });

	const navigate = useNavigate();

	const addProduct = useAddProduct();

	const { data } = useCategories();

	return (
		<div className='container'>
			<h1>Add Product</h1>
			{addProduct.error && <Alert>{addProduct.error.message}</Alert>}
			<form
				style={{ marginTop: "1rem" }}
				onSubmit={handleSubmit((data) => {
					console.log(data);
					addProduct.mutate({
						id: Date.now(),
						title: data.title,
						price: data.price,
						description: data.description,
						image: data.image,
						category: data.category,
					});
					navigate("/details");
					reset();
				})}
			>
				<label
					htmlFor='Title'
					className='form-label'
				>
					Title:
				</label>
				<input
					{...register("title")}
					type='text'
					className='form-control'
					id='Title'
				/>
				{errors.title && <p className='text-danger'>{errors.title.message}</p>}
				<label
					htmlFor='Price'
					className='form-label'
				>
					Price:
				</label>
				<input
					{...register("price")}
					type='text'
					className='form-control'
					id='Price'
				/>
				{errors.price && <p className='text-danger'>{errors.price.message}</p>}
				<label
					htmlFor='Description'
					className='form-label'
				>
					Description
				</label>
				<input
					{...register("description")}
					type='text'
					className='form-control'
					id='Description'
				/>
				{errors.description && (
					<p className='text-danger'>{errors.description.message}</p>
				)}
				<label
					htmlFor='Image'
					className='form-label'
				>
					Image:
				</label>
				<input
					{...register("image")}
					type='text'
					className='form-control'
					id='Image'
				/>
				{errors.image && <p className='text-danger'>{errors.image.message}</p>}
				<label className='form-label'>Category:</label>
				<Controller
					name='category'
					control={control}
					defaultValue='' // Set a default value if required
					render={({ field }) => (
						<Dropdown
							{...field} // Pass field props like value, onChange, etc.
							data={data}
							onSelect={() => {}}
						/>
					)}
				/>
				<button className='btn btn-primary mt-3'>Submit</button>
			</form>
		</div>
	);
};

export default Forms;
