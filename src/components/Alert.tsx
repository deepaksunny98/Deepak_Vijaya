import { ReactNode, useState } from "react";

interface Props {
	children: ReactNode;
}

const Alert = ({ children }: Props) => {
	const [showAlert, setAlert] = useState(true);
	return (
		<>
			{showAlert && (
				<div
					className='alert alert-warning alert-dismissible fade show'
					role='alert'
				>
					<strong>{children}</strong>
					<button
						type='button'
						className='btn-close'
						data-bs-dismiss='alert'
						aria-label='Close'
						onClick={() => setAlert(false)}
					></button>
				</div>
			)}
		</>
	);
};

export default Alert;
