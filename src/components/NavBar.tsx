import { Link, NavLink } from "react-router-dom";

const NavBar = () => {
	return (
		<nav
			className='navbar navbar-expand-lg'
			style={{ background: "#f0f0f0", marginBottom: "1rem" }}
		>
			<div className='container-fluid'>
				<Link
					className='navbar-brand'
					to={"/"}
				>
					Deepak-Vijaya
				</Link>
				<div
					className='collapse navbar-collapse'
					id='navbarNav'
				>
					<ul className='navbar-nav'>
						<li className='nav-item'>
							<NavLink
								to={"/"}
								className='nav-link'
							>
								Products
							</NavLink>
						</li>
						<li className='nav-item'>
							<NavLink
								to={"/details"}
								className='nav-link'
							>
								Details
							</NavLink>
						</li>
						<li className='nav-item'>
							<NavLink
								to={"/form"}
								className='nav-link'
							>
								Form
							</NavLink>
						</li>
					</ul>
				</div>
			</div>
		</nav>
	);
};

export default NavBar;
