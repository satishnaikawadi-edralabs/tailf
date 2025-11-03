import { promises } from 'fs'
import { setLastVersionFileSize } from '../../app';
const { stat,open } = promises

const getNewlyAddedLines = async(filePath: string,lastVersionFileSize?: number) => {
    let newLines: string[] = [];
    if(lastVersionFileSize !== undefined){
        const file = await open(filePath, "r");
        const fileStats = await stat(filePath);
        const updatedFileSize = fileStats.size;
        let remainingTextFromPreviousChunk = "";

        const bytesToRead = 64;
        let startPosition = lastVersionFileSize + 1;

        while (startPosition < updatedFileSize) {
            const remainingBytes = updatedFileSize - startPosition;
            const readSize = Math.min(bytesToRead, remainingBytes);
 
            const buffer = Buffer.alloc(readSize);
            await file.read(buffer as unknown as Uint8Array, 0, readSize, startPosition);

        
            const text = remainingTextFromPreviousChunk + buffer.toString("utf8");
            const parts = text.split("\n");
            remainingTextFromPreviousChunk = parts.pop() ?? "";

            newLines = [...newLines, ...parts];
            startPosition += readSize;
          }

          if (remainingTextFromPreviousChunk !== "") {
            newLines.push(remainingTextFromPreviousChunk);
          }

          setLastVersionFileSize(updatedFileSize)
          await file.close();
    }

    return newLines;
}

export { getNewlyAddedLines }