self.addEventListener("push", (event) => {
  const message = event.data ? event.data.text() : "Check the news.";

  event.waitUntil(
    self.registration.showNotification("Red folder news", {
      body: message,
      icon: "/app-icon.png",
    })
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(self.clients.openWindow("/"));
});