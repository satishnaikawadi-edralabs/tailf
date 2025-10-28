import { app } from './app'
import { readFile } from "fs";
import { promisify } from "util";
import {
  getLastTenLinesOfFile,
  getLastTenLinesOfFileV2,
} from "./utils/get-last-10-lines";
const PORT = process.env.PORT;

app.listen(PORT, async () => {
  console.log(`Express server listening on port ${PORT}`);
  // const readFileAsync = promisify(readFile)

  // const content = await readFileAsync('src/logs/test.log', 'utf8')

  // const lines = content.split(/\n/)

  // const requiredLines = []
  // for (let index = lines.length - 1; index >= 0 && requiredLines.length < 10; index--) {
  //   const line = lines[index]
  //   requiredLines.push(line)
  // }

  // for (const line of requiredLines) {
  //   console.log(line.trim())
  // }

  const lines = await getLastTenLinesOfFileV2("src/logs/test.log");
  for (const line of lines) {
    console.log(line);
  }
  // getLastTenLinesOfFile("src/logs/test.log");
  // readCompleteFile("src/logs/test.log");
});
