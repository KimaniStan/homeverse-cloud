const WEB3FORMS_ACCESS_KEY = "409e7e7b-a164-42e3-b295-cca603675c9d";
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

export async function submitWeb3Form(fields: Record<string, string>): Promise<void> {
  const response = await fetch(WEB3FORMS_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ access_key: WEB3FORMS_ACCESS_KEY, ...fields }),
  });
  const result = await response.json() as { success?: boolean; message?: string };

  if (!response.ok || !result.success) {
    throw new Error(result.message || "The form could not be sent. Please try again.");
  }
}
