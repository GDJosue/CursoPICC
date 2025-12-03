window.initializeCourse = function () {
	var match,
		pl = /\+/g,  // Regex for replacing addition symbol with a space
		search = /([^&=]+)=?([^&]*)/g,
		decode = function (s) { return decodeURIComponent(s.replace(pl, " ")); },
		query = window.location.search.substring(1);

	var urlParams = {};
	while (match = search.exec(query)) {
		urlParams[decode(match[1])] = decode(match[2]);
	}

	if (window.language && window.language !== "{{language}}") {
		allencomm.setLanguage(window.language, window.rtl === "true");
	}

	var guid = urlParams.guid || window.guid;
	if (guid) {
		window.renderCourse(guid);
	}
};

window.renderCourse = function (guid) {
	if (allencommContext) {
		var project = allencommContext.project;
		var nodeMap = {};

		function mapNode(node) {
			nodeMap[node.guid] = node;
			if (!node.nodes) {
				return;
			}
			node.nodes.forEach((value, index) => {
				mapNode(value);
			});
		}
		mapNode(project);

		var page = nodeMap[guid];
		var dynamicContext = {
			page: page,
			container: page,
			project: project
		};

		if (!page) {
			var projectThemeName = (window.allencommProjectThemes)
				? Object.keys(window.allencommProjectThemes)[0]
				: null;
			var themeName = (window.allencommProjectThemes && window.allencommProjectThemes[projectThemeName] && window.allencommProjectThemes[projectThemeName].themes)
				? Object.keys(window.allencommProjectThemes[projectThemeName].themes)[0]
				: null;

			allencomm.setDefaultProjectThemeName(projectThemeName);
			allencomm.setDefaultThemeName(themeName);
		}

		var componentHtml = allencomm.renderDynamicComponent((page ? "p-" : "") + guid, "root", dynamicContext);
		var container = document.querySelector("#preview-root");

		while (container && container.lastChild) {
			container.removeChild(container.lastChild);
		}

		container.append(componentHtml[0]);
	}
};
