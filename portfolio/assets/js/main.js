/* Shared by every page: the back-to-top rocket and the mobile menu. */
(function () {
	'use strict';

	try {
		/* Rocket: appears as soon as the page is scrolled. Without JavaScript it stays visible. */
		var rocket = document.querySelector('.to-top');
		if (rocket) {
			var update = function () {
				rocket.classList.toggle('is-visible', window.scrollY > 0);
			};
			window.addEventListener('scroll', update, { passive: true });
			update();
		}

		/* Mobile menu: the button opens and closes the list of links. */
		var toggle = document.querySelector('.nav-toggle');
		var links = document.getElementById('nav-links');
		if (toggle && links) {
			var setOpen = function (open) {
				links.classList.toggle('is-open', open);
				toggle.classList.toggle('is-open', open);
				toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
				toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
			};

			toggle.addEventListener('click', function () {
				setOpen(!links.classList.contains('is-open'));
			});

			links.addEventListener('click', function (e) {
				if (e.target.closest('a')) setOpen(false);
			});

			document.addEventListener('keydown', function (e) {
				if (e.key === 'Escape' && links.classList.contains('is-open')) {
					setOpen(false);
					toggle.focus();
				}
			});

			/* Keep the menu closed when the window is widened past the breakpoint (900px, same as the CSS). */
			window.matchMedia('(min-width: 901px)').addEventListener('change', function (e) {
				if (e.matches) setOpen(false);
			});
		}
	} catch (err) {
		/* The page works without any of this, so fail quietly. */
	}
})();
