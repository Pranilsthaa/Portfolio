import { renderToString } from "react-dom/server";
import App from "./App";
import MobileWork from "./MobileWork";

export function render(route) {
  return renderToString(route === "/react-native/" ? <MobileWork /> : <App />);
}
