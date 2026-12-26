// chat-v2-client.js — Clean side-by-side chat caller for StoryChat AI
window.sendStoryChatV2 = async function (supabaseClient, sessionId, userMessage) {
  try {
    const { data: sessionData } = await supabaseClient.auth.getSession();
    if (!sessionData?.session) {
      return "Error: Session expired. Please log out and sign in again.";
    }

    const { data, error } = await supabaseClient.functions.invoke("chat-v2", {
      body: {
        session_id: sessionId,
        user_message: userMessage,
      },
    });

    if (error) {
      console.error("chat-v2 error:", error);
      return `Error: ${error.message || "Could not reach chat-v2"}`;
    }

    return data?.reply || "Narrator: *no reply received, try again.*";
  } catch (err) {
    console.error("sendStoryChatV2 exception:", err);
    return `Error: ${err?.message || String(err)}`;
  }
};
