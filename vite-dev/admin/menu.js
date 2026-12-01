const menu = [];

const baseName = '/administration';

menu.push({
	name: 'users',
	title: 'Users',
	url: baseName + '/users',
	icon: _g.getMainUrl() + 'assets/icons/users.svg',
});

menu.push({
	name: 'translations',
	title: 'Translations',
	url: baseName + '/translations',
	icon: _g.getMainUrl() + 'assets/icons/translations.svg',
});

menu.push({
	name: 'metadata',
	title: 'Page meta tags',
	url: baseName + '/metadata',
	icon: _g.getMainUrl() + 'assets/icons/book.svg',
});

menu.push({
	name: 'settings',
	title: 'Settings',
	url: baseName + '/settings',
	icon: _g.getMainUrl() + 'assets/icons/cog.svg',
});

export default menu;
