import { verifyAccess } from '@vercel/flags';
import { getProviderData } from '@vercel/flags/next';
import * as flags from '@/lib/flags';

export async function GET(request: Request) {
  const access = await verifyAccess(request.headers.get('Authorization'));
  if (!access) return Response.json(null, { status: 401 });
  return Response.json(getProviderData(flags));
}
