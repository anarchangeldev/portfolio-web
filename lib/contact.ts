export type SendResult = 'sent' | 'failed' | 'noId';

export async function sendMessage(message: Record<string, FormDataEntryValue>): Promise<SendResult> {
  const id = process.env.NEXT_PUBLIC_FORMSPREE_ID;
  if (!id) return 'noId';

  try {
    const res = await fetch(`https://formspree.io/f/${id}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(message),
    });
    return res.ok ? 'sent' : 'failed';
  } catch {
    return 'failed';
  }
}
