import { promises as fs } from 'fs'
const { readFile,stat,open } = fs;


const getLastTenLinesOfFile = async (filePath: string) => {

  const content = await readFile(filePath, 'utf8')

  const lines = content.split(/\n/)

  const requiredLines = []
  for (let index = lines.length - 1; index >= 0 && requiredLines.length < 10; index--) {
    const line = lines[index]
    requiredLines.push(line)
  }

  for(const line of requiredLines){
    console.log(line)
  }

  return requiredLines
}


async function getLastTenLinesOfFileV2(filePath: string) {
  const fileStats = await stat(filePath);
  const fileSize = fileStats.size;

  const bytesToRead = 2048;
  let startPosition = fileSize;
  let remainingTextFromPreviousChunk = "";
  let lines: string[] = [];

  const file = await open(filePath, "r");

  while (startPosition > 0 && lines.length < 10) {
    const readSize = Math.min(bytesToRead, startPosition);
    startPosition -= readSize;

    const buffer = Buffer.alloc(readSize);
    await file.read(buffer as unknown as Uint8Array, 0, readSize, startPosition);

    const text = buffer.toString("utf8") + remainingTextFromPreviousChunk;
    const parts = text.split("\n");
    remainingTextFromPreviousChunk = parts.shift() ?? "";

    lines = [...parts, ...lines];

    if (lines.length >= 10) break;
  }

  await file.close();

  return lines.slice(-10);
}



export { getLastTenLinesOfFile,getLastTenLinesOfFileV2 }
