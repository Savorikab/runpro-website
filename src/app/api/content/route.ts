import { NextRequest, NextResponse } from 'next/server';

interface ContentItem {
  id: string;
  key: string;
  locale: string;
  value: string;
  updatedAt: string;
}

// In-memory store for demo (in production, use a database)
const contentStore: ContentItem[] = [];

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const locale = searchParams.get('locale') || 'en';
  const key = searchParams.get('key');

  if (key) {
    const content = contentStore.find(item => item.key === key && item.locale === locale);
    return NextResponse.json(content || null);
  }

  const localeContent = contentStore.filter(item => item.locale === locale);
  return NextResponse.json(localeContent);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { key, locale, value } = body;

    if (!key || !locale || !value) {
      return NextResponse.json(
        { error: 'Missing required fields: key, locale, value' },
        { status: 400 }
      );
    }

    const existingIndex = contentStore.findIndex(
      item => item.key === key && item.locale === locale
    );

    const contentItem: ContentItem = {
      id: existingIndex !== -1 ? contentStore[existingIndex].id : Date.now().toString(),
      key,
      locale,
      value,
      updatedAt: new Date().toISOString()
    };

    if (existingIndex !== -1) {
      contentStore[existingIndex] = contentItem;
    } else {
      contentStore.push(contentItem);
    }

    return NextResponse.json(contentItem, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Invalid JSON body' },
      { status: 400 }
    );
  }
}
