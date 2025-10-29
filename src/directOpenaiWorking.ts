import { Output, ToolLoopAgent, wrapLanguageModel } from "ai";
import { z } from "zod";
import { openai } from "@ai-sdk/openai";

const callGPT = async () => {
  const agent = new ToolLoopAgent({
    model: openai("gpt-5"),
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

  console.log(`worked for model gpt-5`, output);
};

await callGPT();
