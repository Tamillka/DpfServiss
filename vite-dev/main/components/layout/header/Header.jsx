import menuHide from 'main/components/utils/menuHide';
import { useEffect } from 'react';

export const Header = () => {
	useEffect(() => {
		menuHide();
	}, []);

	const isAdmin = uiStore.get('user.isAdmin', false);
	const topValue = isAdmin ? 'top-[50px]' : 'top-0';

	return (
		<div className="min-h-[75px] relative">
			<nav
				className={`fixed z-[999] transition-all bg-gray-200 ${topValue} w-full left-0 flex justify-center items-center h-[75px]`}
				id="header">
				Header
			</nav>
		</div>
	);
};
export default Header;
