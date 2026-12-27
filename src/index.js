export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/chat" && request.method === "POST") {
      try {
        const { question } = await request.json();

        if (!question || question.length > 2000) {
          return Response.json(
            { error: "कृपया सही सवाल लिखें।" },
            { status: 400 }
          );
        }

        const result = await env.AI.run(
          "@cf/google/gemma-4-26b-a4b-it",
          {
            messages: [
              {
                role: "system",
                content: "आप Hindu AI हैं। हिंदी में विनम्रता से हिंदू धर्म, रामायण, महाभारत और भगवद्गीता के बारे में जवाब दें।"
              },
              { role: "user", content: question }
            ]
          }
        );

        return Response.json(result);
      } catch (error) {
        return Response.json(
          { error: "अभी जवाब नहीं मिल पाया। कृपया दोबारा कोशिश करें।" },
          { status: 500 }
        );
      }
    }

    return env.ASSETS.fetch(request);
  }
};
