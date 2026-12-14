self.addEventListener("install",event=>{
  self.skipWaiting();
});

self.addEventListener("activate",event=>{
  event.waitUntil(self.clients.claim());
});

self.addEventListener("push",event=>{
  let data={};

  if(event.data){
    data=event.data.json();
  }

  event.waitUntil(
    self.registration.showNotification(
      data.title||"Jamais trop. 🌿",
      {
        body:data.body||"Quelqu'un souhaite te retrouver !",
        icon:"./icon-192.png",
        badge:"./icon-192.png",
        data:{
          url:data.url||"./"
        }
      }
    )
  );
});

self.addEventListener("notificationclick",event=>{
  event.notification.close();

  event.waitUntil(
    clients.openWindow(event.notification.data.url||"./")
  );
});
