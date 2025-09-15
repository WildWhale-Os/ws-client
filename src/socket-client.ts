import { Manager, Socket } from "socket.io-client";

let socket: Socket;
export const connectToServer = (token: string) => {
  const manager = new Manager(
    "https://teslo-shop-nest-pkbk.onrender.com/socket.io/socket.io.js",
    {
      extraHeaders: {
        authentication: token
      }
    }
  );

  socket?.removeAllListeners();
  socket = manager.socket("/");
  addListenners();
};

const addListenners = () => {
  const statusLabel = document.querySelector<HTMLSpanElement>("#status-label");
  const statusIndicator =
    document.querySelector<HTMLDivElement>("#status-indicator");
  const ulClients = document.querySelector<HTMLUListElement>("#ul-clients");

  const messageForm = document.querySelector<HTMLFormElement>("#message-form");
  const messageInput =
    document.querySelector<HTMLInputElement>("#message-input");
  const messageList = document.querySelector("#ul-messages");

  socket.on("connect", () => {
    if (statusLabel) statusLabel.innerHTML = "connected";
    if (statusIndicator) statusIndicator.style.background = "green";
    console.log("connected");
  });
  socket.on("disconnect", () => {
    if (statusLabel) statusLabel.innerHTML = "disconnected";
    if (statusIndicator) statusIndicator.style.background = "red";
    console.log("disconnected");
  });

  socket.on("clients", (clients: string[]) => {
    if (ulClients) {
      let innerHTML = "";
      clients.forEach((id) => {
        innerHTML += `<li>${id}</li>\n`;
      });
      ulClients.innerHTML = innerHTML;
    }
  });

  if (messageForm)
    messageForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!messageInput || !messageInput.value.trim().length) return;
      socket.emit("message-from-client", {
        id: "YO!",
        message: messageInput.value.trim()
      });
      messageInput.value = "";
    });

  socket.on(
    "server-messsage",
    (payload: { fullName: string; message: string }) => {
      const newMessage = `
        <strong>
          ${payload.fullName}
        </strong>
        <span>
          ${payload.message}
        </span>
      `;
      const li = document.createElement("li");
      li.innerHTML = newMessage;
      if (messageList) messageList.append(li);
    }
  );
};
