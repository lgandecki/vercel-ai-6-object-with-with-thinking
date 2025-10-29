import "dotenv/config";
import { Output, ToolLoopAgent } from "ai";
import { openrouter } from "@openrouter/ai-sdk-provider";
import { z } from "zod";
import { openai } from "@ai-sdk/openai";

const outputSchema = Output.object({ schema: z.object({ weather: z.string() }) });

const openAIAgent = new ToolLoopAgent({ model: openai("gpt-5"), output: outputSchema });
// this generate works
const openAIAgentResult = await openAIAgent.generate({ prompt: "What is the usual weather in San Francisco" });
console.log(openAIAgentResult.output.weather);

const openRouterAgent = new ToolLoopAgent({ model: openrouter("anthropic/claude-haiku-4.5"), output: outputSchema });

// this generate doesn't work
const result = await openRouterAgent.generate({ prompt: "What is the usual weather in San Francisco" });
console.log(result.output.weather);
