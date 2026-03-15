export const runtime = "nodejs";

const encoder = new TextEncoder();

function createEvent(data: unknown, event?: string) {
  let payload = "";
  if (event) {
    payload += `event: ${event}\n`;
  }
  payload += `data: ${JSON.stringify(data)}\n\n`;
  return encoder.encode(payload);
}

export async function GET(request: Request): Promise<Response> {
  const { searchParams } = new URL(request.url);
  const intervalParam = searchParams.get("interval");

  let interval = Number(intervalParam ?? 1000);
  if (!Number.isFinite(interval) || interval <= 0) {
    interval = 1000;
  }
  if (interval < 50) {
    interval = 50;
  }

  const stream = new ReadableStream({
    start(controller) {
      let seq = 0;
      const send = () => {
        const value = Math.random() * 100;
        const event = createEvent({
          value,
          seq,
          timestamp: Date.now(),
        });
        controller.enqueue(event);
        seq += 1;
      };

      // send an initial event
      controller.enqueue(
        createEvent(
          { message: "stream-started", interval },
          "stream-status",
        ),
      );

      const id = setInterval(send, interval);

      const close = () => {
        clearInterval(id);
        try {
          controller.close();
        } catch {
          // ignore
        }
      };

      // close when the client disconnects
      // @ts-ignore - not in standard lib yet
      request.signal.addEventListener("abort", close);
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
      "X-Accel-Buffering": "no",
      "Access-Control-Allow-Origin": "*",
    },
  });
}

