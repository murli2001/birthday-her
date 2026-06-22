import { content } from '../content'

export async function submitWishes(wishes: string[]): Promise<{ ok: boolean }> {
  const key = content.wishes.web3formsAccessKey.trim()

  if (!key) {
    if (import.meta.env.DEV) {
      console.info('[dev] Wishes (no web3forms key set):', wishes)
      return { ok: true }
    }
    return { ok: false }
  }

  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: key,
        subject: content.wishes.emailSubject,
        from_name: 'Birthday Surprise',
        message: [
          `Birthday wishes from ${content.partnerFirstName}:`,
          '',
          `1. ${wishes[0]}`,
          `2. ${wishes[1]}`,
          `3. ${wishes[2]}`,
          `4. ${wishes[3]}`,
        ].join('\n'),
        wish_1: wishes[0],
        wish_2: wishes[1],
        wish_3: wishes[2],
        wish_4: wishes[3],
      }),
    })

    const data = (await res.json()) as { success?: boolean; message?: string }
    return { ok: res.ok && data.success === true }
  } catch {
    return { ok: false }
  }
}
