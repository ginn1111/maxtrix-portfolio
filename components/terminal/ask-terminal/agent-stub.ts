// The seam where Gin's agent plugs in; this stub answers with a placeholder.
// Contract: question + prior turns in, streamed reply text out.
export type Turn = { role: "user" | "agent"; text: string };

function sleep(ms: number): Promise<void> {
  const { promise, resolve } = Promise.withResolvers<void>();
  setTimeout(resolve, ms);
  return promise;
}

export async function* askAgent(
  question: string,
  history: Turn[],
): AsyncGenerator<string> {
  await sleep(400);
  const reply = `[AGENT_STUB] Gin's agent answers "${question}" here (${history.length / 2} earlier turns). Preset commands already answer from site data: try help.`;
  for (const word of reply.split(" ")) {
    await sleep(30);
    yield `${word} `;
  }
}
