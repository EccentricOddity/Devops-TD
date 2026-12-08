

const express = require('express');
const path = require('path');

const app = express();
const port = process.env.PORT || 3000;
const backendUrl = process.env.BACKEND_URL || 'http://127.0.0.1:4000';

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: false }));

app.get('/success', (req, res) => {
	res.render('success');
});

app.get('/', (req, res) => {
	res.render('index', { error: null });
});

app.post('/', async (req, res) => {
	const name = typeof req.body.name === 'string' ? req.body.name.trim() : '';
	const email = typeof req.body.email === 'string' ? req.body.email.trim() : '';
	const password = typeof req.body.password === 'string' ? req.body.password : '';

	if (!name || !email || !password.trim()) {
		return res.status(400).render('index', {
			error: 'Name, email, and password are required.',
		});
	}

	try {
		const backendResponse = await fetch(`${backendUrl}/signup`, {
			method: 'POST',
			headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
			body: new URLSearchParams({ name, email, password }),
		});
		const result = await backendResponse.json();
		console.log('Backend response:', result);
		if (!backendResponse.ok || result.error || result.message !== 'Success') {
			console.error(`Backend signup failed with status ${backendResponse.status}`);
			return res.status(502).render('index', {
				error: 'Your registration could not be saved. Please try again.',
			});
		}

		return res.render('success', { name });
	} catch (error) {
		console.error('Could not reach the signup backend:', error);
		return res.status(502).render('index', {
			error: 'The signup service is unavailable. Please try again later.',
		});
	}
});

if (require.main === module) {
	app.listen(port, () => {
		console.log(`Server listening on port ${port}`);
	});
}

module.exports = app;
