import React from "react";

interface Props {
	data: string[] | undefined;
	onChange: (event: React.ChangeEvent<HTMLSelectElement>) => void;
	value: string;
}

const Dropdown = ({ data, onChange, value }: Props) => {
	return (
		<select
			className='form-select mt-3'
			aria-label='Default select example'
			onChange={onChange}
			value={value}
		>
			<option value={""}>Open this select menu</option>
			{data?.map((d) => (
				<option
					key={d}
					value={d}
				>
					{d}
				</option>
			))}
		</select>
	);
};

export default Dropdown;
