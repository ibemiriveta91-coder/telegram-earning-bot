export default {
  async fetch(request, env) {
    if (request.method !== "POST") {
      return new Response("OK");
    }
    const update = await request.json();
    const msg = update.message;
    if (msg && msg.text) {
      await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: msg.chat.id,
          text: "বট চালু আছে! আপনার মেসেজ পেয়েছি: " + msg.text,
        }),
      });
    }
    return new Response("OK");
  },
};
