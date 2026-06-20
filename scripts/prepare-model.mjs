import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const sourceDir = path.resolve("tfjs_model");
const targetDir = path.resolve("public/model");
const model = JSON.parse(await readFile(path.join(sourceDir, "model.json"), "utf8"));

function tensorRefs(value, output = []) {
  if (Array.isArray(value)) value.forEach((item) => tensorRefs(item, output));
  else if (value?.class_name === "__keras_tensor__") output.push(value.config.keras_history);
  else if (value && typeof value === "object") Object.values(value).forEach((item) => tensorRefs(item, output));
  return output;
}

function normalizeConfig(config) {
  if (Array.isArray(config.input_layers) && typeof config.input_layers[0] === "string") config.input_layers = [config.input_layers];
  if (Array.isArray(config.output_layers) && typeof config.output_layers[0] === "string") config.output_layers = [config.output_layers];

  for (const layer of config.layers ?? []) {
    if (layer.inbound_nodes?.some((node) => !Array.isArray(node))) {
      layer.inbound_nodes = layer.inbound_nodes.map((node) =>
        tensorRefs(node.args).map(([name, nodeIndex, tensorIndex]) => [name, nodeIndex, tensorIndex, node.kwargs ?? {}]),
      );
    }
    if (layer.config?.layers) normalizeConfig(layer.config);
  }
}

function normalizeDtypes(value) {
  if (Array.isArray(value)) return value.map(normalizeDtypes);
  if (!value || typeof value !== "object") return value;
  if ("batch_shape" in value) {
    value.batch_input_shape = value.batch_shape;
    delete value.batch_shape;
  }
  for (const [key, child] of Object.entries(value)) {
    value[key] = key === "dtype" && child?.class_name === "DTypePolicy"
      ? child.config.name
      : normalizeDtypes(child);
  }
  return value;
}

const top = model.modelTopology.model_config.config;
normalizeConfig(top);
normalizeDtypes(model.modelTopology.model_config);
const nested = top.layers.find((layer) => layer.class_name === "Functional" && layer.name.startsWith("mobilenetv2"));

if (nested) {
  const topInput = top.layers.find((layer) => layer.class_name === "InputLayer");
  const nestedInput = nested.config.input_layers[0][0];
  const nestedOutput = nested.config.output_layers[0][0];
  const innerLayers = nested.config.layers.filter((layer) => layer.class_name !== "InputLayer");
  const outerLayers = top.layers.filter((layer) => layer !== topInput && layer !== nested);
  top.layers = [topInput, ...innerLayers, ...outerLayers];

  for (const layer of top.layers) {
    for (const node of layer.inbound_nodes ?? []) {
      for (const edge of node) {
        if (edge[0] === nestedInput) edge[0] = topInput.name;
        if (edge[0] === nested.name) edge[0] = nestedOutput;
      }
    }
  }
}

for (const group of model.weightsManifest) {
  for (const weight of group.weights) {
    if (weight.name.includes("depthwise") && weight.name.endsWith("/kernel")) {
      weight.name = weight.name.replace(/\/kernel$/, "/depthwise_kernel");
    }
  }
}

await mkdir(targetDir, { recursive: true });
await writeFile(path.join(targetDir, "model.json"), JSON.stringify(model));
for (const shard of model.weightsManifest.flatMap((group) => group.paths)) {
  await copyFile(path.join(sourceDir, shard), path.join(targetDir, shard));
}
console.log("Model prepared in public/model.");
