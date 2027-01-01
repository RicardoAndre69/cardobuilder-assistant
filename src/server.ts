import express from "express";
import multer from "multer";
import { indexar, responder } from "./services.js";

const app = express();
app.use(express.json());

const upload = multer({ limits: { fileSize: 5 * 1024 * 1024 }, defParamCharset: "utf8" });

app.post("/documents", upload.single("file"), async (req, res) => {
  if (req.file?.mimetype !== "application/pdf") {
    return res.status(400).json({ error: "Envie um arquivo PDF" });
  }
  const chunks = await indexar(req.file.originalname, req.file.buffer);
  if (chunks === 0) return res.status(400).json({ error: "PDF sem texto" });
  res.json({ document: req.file.originalname, chunks });
});

app.post("/questions", async (req, res) => {
  const { document, question } = req.body ?? {};
  if (!document || !question) {
    return res.status(400).json({ error: "Informe document e question" });
  }
  res.json({ answer: await responder(document, question) });
});

app.listen(3000, () => console.log("API em http://localhost:3000"));