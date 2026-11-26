(function () {
	var toggle = document.querySelector(".navbar-toggler");
	var target = document.getElementById("navbarSupportedContent");
	if (!toggle || !target) {
		return;
	}
	toggle.addEventListener("click", function () {
		var open = target.classList.toggle("show");
		toggle.setAttribute("aria-expanded", open ? "true" : "false");
	});
})();
