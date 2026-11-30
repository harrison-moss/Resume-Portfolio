/* Contact page only: sends the form without leaving the page.
   Without JavaScript the form still submits normally and Formspree shows its own thank-you page. */
(function () {
	'use strict';

	var form = document.getElementById('contact-form');
	var status = document.getElementById('form-status');
	if (!form || !status || !window.fetch) return;

	form.addEventListener('submit', function (e) {
		e.preventDefault();

		var submit = form.querySelector('button[type="submit"]');
		submit.disabled = true;
		status.className = 'form-status';
		status.textContent = 'Sending…';

		fetch(form.action, {
			method: 'POST',
			body: new FormData(form),
			headers: { 'Accept': 'application/json' }
		}).then(function (response) {
			if (!response.ok) throw new Error('Request failed');
			form.reset();
			status.className = 'form-status is-success';
			status.textContent = 'Thank you. Your message was sent and I’ll be in touch soon.';
		}).catch(function () {
			status.className = 'form-status is-error';
			status.textContent = 'Sorry, your message could not be sent. Please check your details and try again.';
		}).then(function () {
			submit.disabled = false;
		});
	});
})();
