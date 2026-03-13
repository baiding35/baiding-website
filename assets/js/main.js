/*
	Eventually by HTML5 UP
	html5up.net | @ajlkn
	Free for personal and commercial use under the CCA 3.0 license (html5up.net/license)
*/

(function() {

	"use strict";

	var	$body = document.querySelector('body');

	var translations = {
		en: {
			lang: 'en',
			title: 'baiding | AI Consulting & Integration for Business',
			description: 'baiding provides AI consulting, solution design, and practical integration services that help businesses reduce costs and improve efficiency in real production environments.',
			heroTitle: 'AI is the Future',
			heroCopy1: 'AI technology services for businesses, including AI consulting, solution planning, system integration, and practical deployment.<br />We help companies reduce costs and improve efficiency in real production workflows.',
			heroCopy2: 'Our services cover enterprise knowledge bases, intelligent customer support, workflow automation, AI assistants, and custom AI integration for business systems.',
			emailPlaceholder: 'Enter your business email',
			submit: 'Request Consultation',
			success: 'Thank you!',
			failure: 'Something went wrong. Please try again.',
			invalidEmail: 'Please enter a valid email address.',
			toggleLabel: '中文'
		},
		zh: {
			lang: 'zh-CN',
			title: 'baiding | 企业 AI 咨询与接入服务',
			description: 'baiding 为企业提供 AI 咨询、方案设计与实际接入服务，帮助企业在真实生产场景中实现降本增效。',
			heroTitle: 'AI就是未来',
			heroCopy1: '面向企业提供 AI 技术服务，包括 AI 咨询、方案规划、系统接入与实际落地。<br />帮助企业在真实生产流程中实现降本增效。',
			heroCopy2: '服务涵盖企业知识库、智能客服、流程自动化、AI 助手以及业务系统的定制化 AI 接入。',
			emailPlaceholder: '请输入企业邮箱',
			submit: '预约咨询',
			success: '提交成功，感谢联系。',
			failure: '提交失败，请稍后重试。',
			invalidEmail: '请输入有效的邮箱地址。',
			toggleLabel: 'EN'
		}
	};

	var currentLanguage = 'en';

	function setLanguage(language) {

		var copy = translations[language];
		var titleText = document.getElementById('hero-title-text');
		var copy1 = document.getElementById('hero-copy-1');
		var copy2 = document.getElementById('hero-copy-2');
		var email = document.getElementById('email');
		var submit = document.getElementById('submit-button');
		var toggle = document.getElementById('language-toggle');
		var metaDescription = document.querySelector('meta[name="description"]');

		if (!copy)
			return;

		document.documentElement.lang = copy.lang;
		document.title = copy.title;

		if (metaDescription)
			metaDescription.setAttribute('content', copy.description);

		if (titleText)
			titleText.innerHTML = copy.heroTitle;

		if (copy1)
			copy1.innerHTML = copy.heroCopy1;

		if (copy2)
			copy2.innerHTML = copy.heroCopy2;

		if (email)
			email.setAttribute('placeholder', copy.emailPlaceholder);

		if (submit)
			submit.value = copy.submit;

		if (toggle)
			toggle.setAttribute('aria-label', copy.toggleLabel);

		currentLanguage = language;

	}

	// Methods/polyfills.

		// classList | (c) @remy | github.com/remy/polyfills | rem.mit-license.org
			!function(){function t(t){this.el=t;for(var n=t.className.replace(/^\s+|\s+$/g,"").split(/\s+/),i=0;i<n.length;i++)e.call(this,n[i])}function n(t,n,i){Object.defineProperty?Object.defineProperty(t,n,{get:i}):t.__defineGetter__(n,i)}if(!("undefined"==typeof window.Element||"classList"in document.documentElement)){var i=Array.prototype,e=i.push,s=i.splice,o=i.join;t.prototype={add:function(t){this.contains(t)||(e.call(this,t),this.el.className=this.toString())},contains:function(t){return-1!=this.el.className.indexOf(t)},item:function(t){return this[t]||null},remove:function(t){if(this.contains(t)){for(var n=0;n<this.length&&this[n]!=t;n++);s.call(this,n,1),this.el.className=this.toString()}},toString:function(){return o.call(this," ")},toggle:function(t){return this.contains(t)?this.remove(t):this.add(t),this.contains(t)}},window.DOMTokenList=t,n(Element.prototype,"classList",function(){return new t(this)})}}();

		// canUse
			window.canUse=function(p){if(!window._canUse)window._canUse=document.createElement("div");var e=window._canUse.style,up=p.charAt(0).toUpperCase()+p.slice(1);return p in e||"Moz"+up in e||"Webkit"+up in e||"O"+up in e||"ms"+up in e};

		// window.addEventListener
			(function(){if("addEventListener"in window)return;window.addEventListener=function(type,f){window.attachEvent("on"+type,f)}})();

	// Play initial animations on page load.
		window.addEventListener('load', function() {
			window.setTimeout(function() {
				$body.classList.remove('is-preload');
			}, 100);
		});

	// Language Toggle.
		(function() {

			var $toggle = document.getElementById('language-toggle');

			if (!$toggle)
				return;

			$toggle.addEventListener('click', function(event) {

				event.preventDefault();
				setLanguage(currentLanguage === 'en' ? 'zh' : 'en');

			});

			setLanguage(currentLanguage);

		})();

	// Slideshow Background.
		(function() {

			// Settings.
				var settings = {

					// Images (in the format of 'url': 'alignment').
						images: {
							'images/bg01.jpg': 'center',
							'images/bg02.jpg': 'center',
							'images/bg03.jpg': 'center'
						},

					// Delay.
						delay: 6000

				};

			// Vars.
				var	pos = 0, lastPos = 0,
					$wrapper, $bgs = [], $bg,
					k, v;

			// Create BG wrapper, BGs.
				$wrapper = document.createElement('div');
					$wrapper.id = 'bg';
					$body.appendChild($wrapper);

				for (k in settings.images) {

					// Create BG.
						$bg = document.createElement('div');
							$bg.style.backgroundImage = 'url("' + k + '")';
							$bg.style.backgroundPosition = settings.images[k];
							$wrapper.appendChild($bg);

					// Add it to array.
						$bgs.push($bg);

				}

			// Main loop.
				$bgs[pos].classList.add('visible');
				$bgs[pos].classList.add('top');

				// Bail if we only have a single BG or the client doesn't support transitions.
					if ($bgs.length == 1
					||	!canUse('transition'))
						return;

				window.setInterval(function() {

					lastPos = pos;
					pos++;

					// Wrap to beginning if necessary.
						if (pos >= $bgs.length)
							pos = 0;

					// Swap top images.
						$bgs[lastPos].classList.remove('top');
						$bgs[pos].classList.add('visible');
						$bgs[pos].classList.add('top');

					// Hide last image after a short delay.
						window.setTimeout(function() {
							$bgs[lastPos].classList.remove('visible');
						}, settings.delay / 2);

				}, settings.delay);

		})();

	// Signup Form.
		(function() {

			// Vars.
				var $form = document.querySelectorAll('#signup-form')[0],
					$submit = document.querySelectorAll('#signup-form input[type="submit"]')[0],
					$message;

			// Bail if addEventListener isn't supported.
				if (!('addEventListener' in $form))
					return;

			// Message.
				$message = document.createElement('span');
					$message.classList.add('message');
					$form.appendChild($message);

				$message._show = function(type, text) {

					$message.innerHTML = text;
					$message.classList.add(type);
					$message.classList.add('visible');

					window.setTimeout(function() {
						$message._hide();
					}, 3000);

				};

				$message._hide = function() {
					$message.classList.remove('visible');
				};

			// Events.
			// Note: If you're *not* using AJAX, get rid of this event listener.
				$form.addEventListener('submit', function(event) {

					event.stopPropagation();
					event.preventDefault();

					// Hide message.
						$message._hide();

					// Disable submit.
						$submit.disabled = true;

					// Process form.
						(function() {

							var email = ($form.querySelector('#email').value || '').trim();
							var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

							if (!emailPattern.test(email)) {
								$submit.disabled = false;
								$message._show('failure', translations[currentLanguage].invalidEmail);
								return;
							}

							fetch('https://baiding.io/api/lead', {
								method: 'POST',
								headers: {
									'Content-Type': 'application/json'
								},
								body: JSON.stringify({
									email: email
								})
							})
								.then(function(response) {
									if (!response.ok)
										throw new Error('Request failed');

									return response.json();
								})
								.then(function() {
									$form.reset();
									$submit.disabled = false;
									$message._show('success', translations[currentLanguage].success);
								})
								.catch(function() {
									$submit.disabled = false;
									$message._show('failure', translations[currentLanguage].failure);
								});

						})();

				});

		})();

})();
