// One Prompt Art post entry: copies POST.json to /output.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const destination = "/output/POST.json";

mkdirSync(dirname(destination), { recursive: true });
copyFileSync(join(here, "POST.json"), destination);
console.log(`one painting, painted by everyone: copied POST.json to ${destination}`);
