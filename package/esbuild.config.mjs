// @ts-check
import * as esbuild from "esbuild";

/** @type {import('esbuild').BuildOptions} */
const commonOptions = {
  entryPoints: ["src/index.ts"],
  bundle: true,
  packages: "external",
  platform: "node",
  target: "esnext",
  jsx: "automatic",
};

const cjsContext = await esbuild.context({
  ...commonOptions,
  format: "cjs",
  outfile: "dist/index.cjs",
});

// src/index.ts --bundle --outdir=dist --packages=external --platform=node --target=esnext --format=esm
const esmContext = await esbuild.context({
  ...commonOptions,
  format: "esm",
  outfile: "dist/index.mjs",
});

const cleanUp = async () => {
  await cjsContext.dispose();
  await esmContext.dispose();
};

const args = process.argv.slice(2);
if (args.includes("--watch")) {
  await Promise.all([cjsContext.watch(), esmContext.watch()]);
} else {
  await cjsContext.rebuild();
  await esmContext.rebuild();

  await cjsContext.dispose();
  await esmContext.dispose();
}

process.addListener("SIGINT", cleanUp);
process.addListener("SIGTERM", cleanUp);
process.addListener("exit", cleanUp);
