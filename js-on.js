// Marks the page as running JavaScript before anything shows, so the build-time copy of the page
// (#prerender, for search engines and AI assistants) stays hidden while the app starts.
document.documentElement.classList.add("js");
