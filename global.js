document.getElementById("year").textContent = new Date().getFullYear();

// smooth scrolling for internal links (optional)
document.querySelectorAll('a.nav-link[href^="#"], a.btn[href^="#"]').forEach(function (anchor) {
	anchor.addEventListener("click", function (e) {
		var target = document.querySelector(this.getAttribute("href"));
		if (target) {
			e.preventDefault();
			target.scrollIntoView({ behavior: "smooth", block: "start" });
			// collapse navbar on small screens
			var navCollapse = document.querySelector(".navbar-collapse");
			if (navCollapse && navCollapse.classList.contains("show")) {
				var bsCollapse = bootstrap.Collapse.getInstance(navCollapse) || new bootstrap.Collapse(navCollapse, { toggle: false });
				bsCollapse.hide();
			}
		}
	});
});
