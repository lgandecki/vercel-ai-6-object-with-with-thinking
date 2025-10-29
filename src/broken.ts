import { Output, ToolLoopAgent } from "ai";
import { z } from "zod";
import { openrouter } from "@openrouter/ai-sdk-provider";

const runThroughOpenRouter = async (model: string) => {
  const agent = new ToolLoopAgent({
    model: openrouter(model),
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

  console.log(output.weather);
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
