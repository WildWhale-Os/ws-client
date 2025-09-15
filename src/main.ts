import "./style.css";
// import typescriptLogo from "./typescript.svg";
// import viteLogo from "/vite.svg";
// import { setupCounter } from "./counter.ts";
import { connectToServer } from "./socket-client.ts";

document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
  <div>
    <h1>WebSocket - Client</h1>
    <div style="display: flex; align-items: center; justify-content: center; gap: 8px; margin: 16px 0;">
      <label for="jwt-input">JWT:</label>
      <input id="jwt-input" type="text" placeholder="JWT" style="flex: 1; min-width: 180px;" />
      <button id="connect-btn" type="button">Connect</button>
    </div>
    <div style="display: flex; align-items: center; justify-content: center;">
      <div id="status-indicator" style="width: 24px; height: 24px; border-radius: 50%; background: red; margin-right: 8px;"></div>
      <span id="status-label">Desconnected</span>
    </div>
    <ul id='ul-clients' style='text-align: left;'></ul>
    <form id="message-form" style="margin-top: 1rem; display: flex; align-items: center; justify-content: center; gap: 8px;">
      <label for="message-input">Mensaje:</label>
      <input id="message-input" type="text" placeholder="message" style="flex: 1; min-width: 120px;" />
      <button id="message-submit" type="submit">Submit</button>
    </form>

    <h3>Messages</h3>
    <ul id="ul-messages" style="text-align: left;"></ul>
  </div>
`;

const jwtInput = document.querySelector<HTMLInputElement>("#jwt-input");
const connectBtn = document.querySelector<HTMLButtonElement>("#connect-btn");
if (connectBtn)
  connectBtn.addEventListener("click", () => {
    if (!jwtInput || !jwtInput.value.trim().length)
      return alert("Enter a valid JWT");
    connectToServer(jwtInput.value.trim());
  });

// setupCounter(document.querySelector<HTMLButtonElement>("#counter")!);
