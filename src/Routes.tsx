import { createBrowserRouter, Form } from "react-router-dom";
import Layout from "./components/Layout";
import Products from "./components/products";
import Details from "./components/Details";

const router = createBrowserRouter([
	{
		path: "/",
		element: <Layout />,
		children: [
			{ index: true, element: <Products /> },
			{ path: "details", element: <Details /> },
			{ path: "form", element: <Form /> },
		],
	},
]);

export default router;
