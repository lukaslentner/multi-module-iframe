const displayIframe = document.getElementById('display');
const MODULES_SUBFOLDER = 'modules/';
const INITIAL_MODULE = 'module1';

let lastSyncedDisplayUrl = null;

function getCurrentDisplayUrl() {
	return (displayIframe.contentWindow.location.pathname + displayIframe.contentWindow.location.search + displayIframe.contentWindow.location.hash).substr(window.location.pathname.length);
}

function syncDisplayUrlFromTop() {
	
	// Set initial modele if no hash is present
	if(window.location.hash === '') {
		window.history.replaceState(null, '', window.location.pathname + '#' + INITIAL_MODULE + '/');
	}
	
	const currentTopHash = window.location.hash;
	const currentDisplayUrl = getCurrentDisplayUrl();

	const newDisplayUrl = MODULES_SUBFOLDER + currentTopHash.slice(1);
	
	if (currentDisplayUrl !== newDisplayUrl) {
		lastSyncedDisplayUrl = newDisplayUrl;
		displayIframe.contentWindow.location.replace(newDisplayUrl);
	}
	
}

function monitorDisplayUrlChange() {

	// Don't monitor changes when the iframe is blank (initial state)
	if (displayIframe.contentWindow.location.href === 'about:blank') {
		return;
	}
	
	const currentDisplayUrl = getCurrentDisplayUrl();
	
	const newTopHash = '#' + currentDisplayUrl.substr(MODULES_SUBFOLDER.length);
	
	if (currentDisplayUrl !== lastSyncedDisplayUrl) {
		lastSyncedDisplayUrl = currentDisplayUrl;
		window.history.replaceState(null, '', window.location.pathname + newTopHash);
	}
	
	window.document.title = displayIframe.contentDocument.title;
	
}

window.addEventListener('popstate', syncDisplayUrlFromTop);
syncDisplayUrlFromTop();

monitorDisplayUrlChange();
setInterval(monitorDisplayUrlChange, 100);