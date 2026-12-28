const API_TIMEOUT_MS = 10000;

async function request(path, payload) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), API_TIMEOUT_MS);

  try {
    const response = await fetch(path, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    let data = {};
    try {
      data = await response.json();
    } catch {
      data = {};
    }

    if (!response.ok || data.success === false) {
      const error = new Error(data.message || "The request could not be completed.");
      error.status = response.status;
      throw error;
    }

    return data;
  } finally {
    clearTimeout(timeoutId);
  }
}

export function submitInquiry(payload) {
  return request("/api/inquiries", payload);
}

export function subscribeToNewsletter(email) {
  return request("/api/newsletter", { email });
}
