import React from "react";

interface Props {
	data: string[] | undefined;
	onChange?: (event: React.ChangeEvent<HTMLSelectElement>) => void;
	value?: string;
	onSelect: (value: string) => void;
}

const Dropdown = ({ data, onChange, value, onSelect }: Props) => {
	return (
		<select
			className='form-select mt-3'
			aria-label='Default select example'
			onChange={(event) => (onChange ? onChange : onSelect(event.target.value))}
			value={value}
		>
			<option value={""}>Select option</option>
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
