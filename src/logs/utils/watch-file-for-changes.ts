import { watch } from "fs";
import { getNewlyAddedLines } from "./get-newly-added-lines";
import { getLastVersionFileSize } from "../../app";
import { getWebSocketManager } from "../../websocket/websocketHandler";

const checkFileChangesAndBroadcast = (filePath: string) => {
  watch(filePath, {}, async(event) => {
    if (event === "change") {
      try {
      const newLines = await getNewlyAddedLines(filePath, getLastVersionFileSize());
      const wsManager = getWebSocketManager();
      console.log("newLines",newLines)
      wsManager.broadcastToAll(newLines);
      } catch (error) {
        console.log(error)
      }
    }
  });
};

export { checkFileChangesAndBroadcast }
