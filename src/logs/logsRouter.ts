import { Router } from "express";
import { getLastTenLinesOfFileV2 } from "./utils/get-last-10-lines";
import { join } from "path";
import { cwd } from "process";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const lastTenLines = await getLastTenLinesOfFileV2(
      join(cwd(), "src/logs/test.log")
    );
    res.status(200).send({ logs: lastTenLines });
  } catch (error) {
    res.status(500).send({ message: "Something went wrong!" });
  }
});

export default router;
