import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

export async function POST() {
  return NextResponse.json(
    {
      disabled: true,
      message: 'Subscriptions and payments are disabled. SA AI is completely free.',
    },
    { status: 410 }
  );
}
