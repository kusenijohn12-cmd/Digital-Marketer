export default {
  fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/shop" || url.pathname === "/shop/") {
      url.pathname = "/shop.html";
      return env.ASSETS.fetch(new Request(url, request));
    }

    return env.ASSETS.fetch(request);
  },
};
