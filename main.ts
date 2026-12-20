import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const sentence: string =
  "When the Wi-Fi dies, I will trade takeout soy sauce packets to my neighbors until someone finally caves and gives me their hotspot.";

const outputDir: string = "/output";
const outputPath: string = "/output/entry.txt";

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, sentence + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync(outputPath, 0o644);
