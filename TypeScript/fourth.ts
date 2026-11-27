type TNotification =
    | { type: "text"; content: string; priority: "low" | "high" }
    | { type: "image"; url: string; size: { width: number; height: number } }
    | { type: "video"; url: string; duration: number };

type NotificationHandlers = {
    text: (content: string, priority: "low" | "high") => void;
    image: (url: string, size: { width: number; height: number }) => void;
    video: (url: string, duration: number) => void;
};

function processNotifications(notifications: TNotification[], handlers: NotificationHandlers): void {
    for (const notification of notifications) {
        switch (notification.type) {
            case "text":
                handlers.text(notification.content, notification.priority);
                break;
            case "image":
                handlers.image(notification.url, notification.size);
                break;
            case "video":
                handlers.video(notification.url, notification.duration);
                break;
        }
    }
}

const notifications: TNotification[] = [
    { type: "text", content: "Заказ собран", priority: "high" },
    { type: "image", url: "/images/order.jpg", size: { width: 800, height: 600 } },
    { type: "video", url: "/videos/guide.mp4", duration: 45 },
];

processNotifications(notifications, {
    text: (content, priority) => console.log(`Текст (${priority}): ${content}`),
    image: (url, size) => console.log(`Изображение ${url}: ${size.width} × ${size.height} пикселей`),
    video: (url, duration) => console.log(`Видео ${url}: ${duration} сек.`),
});
