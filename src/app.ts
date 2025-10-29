import express from 'express'
import { Request, Response, NextFunction } from 'express'
import * as bodyParser from 'body-parser'
import morgan from 'morgan'
import router from "./logs/logsRouter";
import cors from "cors";
import { promises } from "fs";
import { join } from "path";
import { cwd } from "process";
const { stat } = promises;

export let lastVersionFileSize: number | undefined;

export const setLastVersionFileSize = (size: number) => {
  lastVersionFileSize = size;
};

export const getLastVersionFileSize = (): number | undefined => {
  return lastVersionFileSize;
};

(async () => {
  const fileSize = await stat(join(cwd(), "src/logs/test.log"));
  setLastVersionFileSize(fileSize.size);
})();

export const app = express();

// Default route
function defaultRoute(req: Request, res: Response, next: NextFunction) {
  res.sendStatus(404);
}

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(morgan("tiny"));
app.use(cors());
app.use("/logs", router);
app.use(defaultRoute);
