import { tegami } from "tegami";
import { runCli } from "tegami/cli";
import { github } from "tegami/plugins/github";

const paper = tegami({
  plugins: [
    github({
      repo: "spellsaif/timi",
      versionPr: {
        base: "main",
      },
    }),
  ],
});

await runCli(paper);