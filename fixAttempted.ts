import { Output, ToolLoopAgent, wrapLanguageModel } from "ai";
import { z } from "zod";
import { openrouter } from "@openrouter/ai-sdk-provider";
import { thinkingSchemaMiddleware } from "./src/thinkingSchemaMiddleware";
import { openai } from "@ai-sdk/openai";

const runThroughOpenRouter = async (modelName: string) => {
  let model = openrouter(modelName);
  if (["claude", "minimax", "kimi"].some((name) => modelName.includes(name))) {
    model = wrapLanguageModel({ model, middleware: thinkingSchemaMiddleware });
  }

  const agent = new ToolLoopAgent({
    model,
    output: Output.object({
      schema: z.object({
        weather: z.string(),
      }),
    }),
  });

  // output is an array with an inferred element type
  const { output } = await agent.generate({
    prompt: "What is the usual weather in San Francisco",
  });

  console.log(`worked for model ${modelName}`, output);
};
const modelsToTest = ["moonshotai/kimi-k2-0905:exacto", "anthropic/claude-haiku-4.5", "minimax/minimax-m2:free"];

await Promise.all(
  modelsToTest.map(async (model) => {
    try {
      await runThroughOpenRouter(model);
    } catch (error) {
      console.error(`Error running ${model}:`, error);
    }
  })
);
