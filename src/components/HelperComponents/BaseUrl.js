const URLFunc = () => {
	const url = window.location.origin.split(':3000')[0];
	if (!process.env.NODE_ENV || process.env.NODE_ENV === 'development') {
		return 'http://89.167.102.77:3000'
	}
		return `${url}`;
	
};

export default URLFunc;