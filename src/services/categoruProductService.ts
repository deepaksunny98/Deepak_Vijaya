import { log } from "console";
import useProductQueryStore from "../store";
import APIClient from "./apiClient";
import { Products } from "./productService";

import React from "react";

const categoruProductService = (category: string) => {
	return new APIClient<Products>("/products/category/" + category);
};

export default categoruProductService;
