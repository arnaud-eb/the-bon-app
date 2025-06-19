"use server";

export async function sendPasswordResetEmail(email: string) {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_APP_URL}/api/reset-password`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.INTERNAL_API_KEY}`,
      },
      body: JSON.stringify({ email }),
    }
  );

  const data = await response.json();

  if (response.ok) {
    return { success: true };
  } else {
    throw new Error(data.error || "Failed to send password reset email");
  }
}
