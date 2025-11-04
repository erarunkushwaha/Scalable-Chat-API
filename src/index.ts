import { WebSocketServer, WebSocket } from "ws";
import { createClient } from "redis";

interface User {
  roomIds: string[];
  ws: WebSocket;
}
async function main() {
  const publisherClient = await createClient()
    .on("error", (err) => console.log("Redis Client Error", err))
    .connect();

  console.log("publisherClient::", publisherClient);

  const subscriberClient = await createClient()
    .on("error", (err) => console.log("Redis Client Error", err))
    .connect();

  console.log("subscriberClient::", subscriberClient);

  const users = new Map<string, User>();

  const wss = new WebSocketServer({ port: 8080 });

  // log user data in every 5 seconds
  setInterval(() => {
    const summary = Array.from(users.entries()).map(([key, user]) => ({
      key,
      rooms: user.roomIds,
    }));
    console.log(summary);
  }, 5000);

  wss.on("connection", function connection(ws) {
    const randomUserId = getRandomId();

    users.set(randomUserId, {
      roomIds: [],
      ws,
    });

    ws.on("error", console.error);

    ws.on("message", function message(data) {
      const parsedData = JSON.parse(data.toString());

      if (parsedData.type === "SUBSCRIBE") {
        const userId = parsedData.userId;
        users.get(userId)?.roomIds.push(parsedData.roomId);
      }

      if (parsedData.type === "UNSUBSCRIBE") {
        const userId = parsedData.userId;
        const user = users.get(userId);
        if (user) {
          user.roomIds = user?.roomIds.filter(
            (roomId) => roomId !== parsedData.roomId
          );
        }
      }

      if (parsedData.type === "SEND_MESSAGE") {
        const message = parsedData.message;
        const roomId = parsedData.roomId;
        // send message to all users in the room
        // users.forEach((value, key) => {
        //   console.log("key::", key);
        //   console.log("value::", value);
        //   if (value.roomIds.includes(roomId)) {
        //     value.ws.send(message);
        //   }
        // });

        publisherClient.publish(roomId, JSON.stringify(parsedData));
      }
      console.log("received: %s", parsedData);
      ws.send("from server: " + data);
    });

    ws.send("something");
  });
}
const getRandomId = (): string => {
  return Math.random().toString(36).substring(2, 8);
};

main();
