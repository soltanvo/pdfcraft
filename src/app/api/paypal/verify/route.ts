import { NextResponse } from 'next/server';

export async function POST() {
  return NextResponse.json(
    {
      disabled: true,
      message: 'Payments and subscriptions are disabled. SA AI is completely free.',
    },
    { status: 410 }
  );
}
