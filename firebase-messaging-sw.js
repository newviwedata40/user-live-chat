self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const targetUrl = (event.notification && event.notification.data && event.notification.data.url)
    ? event.notification.data.url : "https://newviwedata40.github.io/user-live-chat/";
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const client of windows) {
      if (client.url.startsWith("https://newviwedata40.github.io/user-live-chat/")) { await client.focus(); return; }
    }
    await self.clients.openWindow(targetUrl);
  })());
});
importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js");
firebase.initializeApp({"apiKey":"AIzaSyDcbekuMmpM5thGVm5VVf64univ8YHscec","authDomain":"user-live-chat-web.firebaseapp.com","projectId":"user-live-chat-web","messagingSenderId":"122086002857","appId":"1:122086002857:web:f4a0459c8be0bd3d58d9b8"});
const messaging = firebase.messaging();
messaging.onBackgroundMessage((payload) => {
  const data = payload && payload.data ? payload.data : {};
  return self.registration.showNotification(data.title || "لائیو چیٹ: نیا جواب", {
    body: data.body || "آپ کو نیا پیغام موصول ہوا ہے۔",
    data: { url: data.url || "https://newviwedata40.github.io/user-live-chat/" },
    tag: "user-chat-admin-reply",
    renotify: true
  });
});
