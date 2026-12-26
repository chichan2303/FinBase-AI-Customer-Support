
const API_URL = "http://127.0.0.1:8000";

export const sendMessage = async (question) => {

  const response = await fetch(`${API_URL}/api/chat`, {
    method: "POST",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify({
      question: question,
      conversation_id: "session_001"
    })
  });

  if (!response.ok) {
    throw new Error("Unable to get response from FinBase API");
  }

  const data = await response.json();

  return data;
};
