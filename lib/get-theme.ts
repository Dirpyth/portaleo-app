import { cookies } from 'next/headers';

export async function getModeForServer() {
  const cookieStore = await cookies();

  return cookieStore.get('data-mode')?.value as 'dark' | 'light' | undefined;
}
