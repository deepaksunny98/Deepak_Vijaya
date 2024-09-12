import { createBrowserRouter, Form } from "react-router-dom";
import Layout from "./components/Layout";
import Products from "./components/Products";
import Details from "./components/Details";
import Forms from "./components/Forms";

const router = createBrowserRouter([
	{
		path: "/",
		element: <Layout />,
		children: [
			{ index: true, element: <Products /> },
			{ path: "details", element: <Details /> },
			{ path: "form", element: <Forms /> },
		],
	},
]);

export default router;
