import { readFile } from "node:fs/promises";
import path from "node:path";
import * as tf from "@tensorflow/tfjs";

const modelDir = path.resolve("public/model");
const manifest = JSON.parse(await readFile(path.join(modelDir, "model.json"), "utf8"));
const shards = await Promise.all(
  manifest.weightsManifest.flatMap((group) => group.paths).map((name) => readFile(path.join(modelDir, name))),
);
const buffer = Buffer.concat(shards);
const weightData = buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength);

const model = await tf.loadLayersModel({
  load: async () => ({
    modelTopology: manifest.modelTopology,
    weightSpecs: manifest.weightsManifest.flatMap((group) => group.weights),
    weightData,
  }),
});

const input = tf.zeros([1, 224, 224, 3]);
const outputs = model.predict(input);
const expected = [[1, 4], [1, 4], [1, 4], [1, 3], [1, 3]];
const actual = outputs.map((tensor) => tensor.shape);
if (JSON.stringify(actual) !== JSON.stringify(expected)) throw new Error(`Unexpected output shapes: ${JSON.stringify(actual)}`);

const sums = await Promise.all(outputs.map(async (tensor) => (await tensor.data()).reduce((sum, value) => sum + value, 0)));
if (sums.some((sum) => Math.abs(sum - 1) > 1e-4)) throw new Error(`Outputs are not softmax probabilities: ${sums}`);

tf.dispose([input, ...outputs]);
console.log("Model valid: 224×224×3 → 4, 4, 4, 3, 3 softmax outputs.");
