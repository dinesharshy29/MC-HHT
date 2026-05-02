const apiKey = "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";

async function test() {
  const response = await fetch("https://integrate.api.nvidia.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "qwen/qwen-next-80b",
      messages: [{ role: "user", content: "test" }],
      temperature: 0.7,
      max_tokens: 4096
    })
  });
  console.log("Status:", response.status);
  const data = await response.json();
  console.log(JSON.stringify(data, null, 2));
}
test();
