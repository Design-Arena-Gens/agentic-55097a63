import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";

const VERIFY_TOKEN = process.env.FB_VERIFY_TOKEN;
const PAGE_ACCESS_TOKEN = process.env.FB_PAGE_ACCESS_TOKEN;
const APP_SECRET = process.env.FB_APP_SECRET;
const GRAPH_API_URL = "https://graph.facebook.com/v17.0/me/messages";

type MessengerWebhookEntry = {
  id: string;
  time: number;
  messaging?: Array<{
    sender?: { id: string };
    recipient?: { id: string };
    timestamp?: number;
    message?: {
      mid?: string;
      text?: string;
      quick_reply?: { payload?: string };
    };
    postback?: {
      mid?: string;
      title?: string;
      payload?: string;
    };
  }>;
};

type MessengerWebhookBody = {
  object: string;
  entry: MessengerWebhookEntry[];
};

type QuickReplyIntent =
  | "MAIN_MENU"
  | "VIEW_PRODUCTS"
  | "TALK_TO_ADMIN"
  | "FAQ"
  | "PRICING"
  | "DELIVERY"
  | "STOCK"
  | "HUMAN";

const MAIN_MENU_QUICK_REPLIES = [
  {
    content_type: "text",
    title: "View Products · পণ্য দেখুন",
    payload: "VIEW_PRODUCTS",
  },
  {
    content_type: "text",
    title: "Talk to Admin · অ্যাডমিন",
    payload: "TALK_TO_ADMIN",
  },
  {
    content_type: "text",
    title: "FAQ · প্রশ্নোত্তর",
    payload: "FAQ",
  },
] satisfies {
  content_type: "text";
  title: string;
  payload: QuickReplyIntent;
}[];

function verifySignature(signatureHeader: string | null, payload: string) {
  if (!APP_SECRET) {
    return true;
  }

  if (!signatureHeader || !signatureHeader.startsWith("sha256=")) {
    return false;
  }

  const receivedSignature = signatureHeader.replace("sha256=", "");
  const expectedSignature = crypto
    .createHmac("sha256", APP_SECRET)
    .update(payload, "utf8")
    .digest("hex");

  if (receivedSignature.length !== expectedSignature.length) {
    return false;
  }

  return crypto.timingSafeEqual(
    Buffer.from(receivedSignature),
    Buffer.from(expectedSignature),
  );
}

async function sendMessengerMessage(body: unknown) {
  if (!PAGE_ACCESS_TOKEN) {
    console.warn(
      "[Messenger] Skipping send: FB_PAGE_ACCESS_TOKEN not configured",
    );
    return;
  }

  try {
    const response = await fetch(
      `${GRAPH_API_URL}?access_token=${PAGE_ACCESS_TOKEN}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      },
    );

    if (!response.ok) {
      const errorBody = await response.text();
      console.error("[Messenger] Send API error", response.status, errorBody);
    }
  } catch (error) {
    console.error("[Messenger] Network error sending message", error);
  }
}

async function sendTextWithQuickReplies(
  recipientId: string,
  text: string,
  quickReplies: {
    content_type: "text";
    title: string;
    payload: QuickReplyIntent;
  }[] = MAIN_MENU_QUICK_REPLIES,
) {
  return sendMessengerMessage({
    messaging_type: "RESPONSE",
    recipient: { id: recipientId },
    message: {
      text,
      quick_replies: quickReplies,
    },
  });
}

async function sendText(recipientId: string, text: string) {
  return sendMessengerMessage({
    messaging_type: "RESPONSE",
    recipient: { id: recipientId },
    message: { text },
  });
}

function normalizeText(input?: string | null) {
  return input?.trim().toLowerCase() ?? "";
}

function detectIntent(messageText: string): QuickReplyIntent | "UNKNOWN" {
  const normalized = normalizeText(messageText);

  if (!normalized) {
    return "MAIN_MENU";
  }

  if (normalized.includes("menu") || normalized.includes("মেনু")) {
    return "MAIN_MENU";
  }

  if (
    normalized.includes("product") ||
    normalized.includes("পণ্য") ||
    normalized.includes("shop") ||
    normalized.includes("catalog")
  ) {
    return "VIEW_PRODUCTS";
  }

  if (
    normalized.includes("admin") ||
    normalized.includes("মানব") ||
    normalized.includes("কথা বলতে চাই") ||
    normalized.includes("agent") ||
    normalized.includes("representative")
  ) {
    return "TALK_TO_ADMIN";
  }

  if (
    normalized.includes("faq") ||
    normalized.includes("question") ||
    normalized.includes("প্রশ্ন") ||
    normalized.includes("help")
  ) {
    return "FAQ";
  }

  if (
    normalized.includes("price") ||
    normalized.includes("দাম") ||
    normalized.includes("cost") ||
    normalized.includes("মুল্য")
  ) {
    return "PRICING";
  }

  if (
    normalized.includes("delivery") ||
    normalized.includes("ship") ||
    normalized.includes("ডেলিভারি") ||
    normalized.includes("shipping")
  ) {
    return "DELIVERY";
  }

  if (
    normalized.includes("stock") ||
    normalized.includes("inventory") ||
    normalized.includes("স্টক") ||
    normalized.includes("available")
  ) {
    return "STOCK";
  }

  if (
    normalized.includes("call me") ||
    normalized.includes("phone") ||
    normalized.includes("urgent") ||
    normalized.includes("জরুরি") ||
    normalized.includes("bulk")
  ) {
    return "HUMAN";
  }

  return "UNKNOWN";
}

async function handleIntent(recipientId: string, intent: QuickReplyIntent | "UNKNOWN") {
  switch (intent) {
    case "MAIN_MENU":
      return sendTextWithQuickReplies(
        recipientId,
        "Hi there! Welcome to MD Siam Islam. Choose a menu option below or ask your question any time.\n\nসুপ্রভাত! এমডি সিয়াম ইসলাম-এ স্বাগতম। নিচের মেন্যু থেকে একটি বেছে নিন অথবা সরাসরি প্রশ্ন করুন।",
      );
    case "VIEW_PRODUCTS":
      return sendTextWithQuickReplies(
        recipientId,
        "Browse the latest MD Siam Islam products here: https://mdsiamislam.com/shop (sample link).\n\nসর্বশেষ পণ্য দেখতে এখানে যান: https://mdsiamislam.com/shop",
      );
    case "TALK_TO_ADMIN":
      await sendText(
        recipientId,
        "An admin from MD Siam Islam will reach out shortly. জরুরি সহায়তার জন্য আপনার নাম্বার বা পছন্দের যোগাযোগ পদ্ধতি লিখে দিন।",
      );
      return sendTextWithQuickReplies(
        recipientId,
        "While you wait, feel free to explore other options below.",
      );
    case "FAQ":
      return sendTextWithQuickReplies(
        recipientId,
        "Common questions: pricing, delivery time, stock updates, return policy. Tap an option or type your question.\n\nসাধারণ প্রশ্ন: দাম, ডেলিভারি সময়, স্টক আপডেট, রিটার্ন নীতি। নিচের অপশন থেকে নির্বাচন করুন অথবা প্রশ্ন লিখুন।",
        [
          {
            content_type: "text",
            title: "Pricing · মূল্য",
            payload: "PRICING",
          },
          {
            content_type: "text",
            title: "Delivery · ডেলিভারি",
            payload: "DELIVERY",
          },
          {
            content_type: "text",
            title: "Stock · স্টক",
            payload: "STOCK",
          },
          {
            content_type: "text",
            title: "Talk to Admin",
            payload: "TALK_TO_ADMIN",
          },
        ],
      );
    case "PRICING":
      return sendTextWithQuickReplies(
        recipientId,
        "Pricing: Most items range between ৳450-৳1,250. For custom quotes or bulk orders, type your product name and quantity.\n\nপণ্যের দাম সাধারণত ৳৪৫০-৳১,২৫০ টাকার মধ্যে। নির্দিষ্ট পণ্যের জন্য নাম ও পরিমাণ লিখুন।",
      );
    case "DELIVERY":
      return sendTextWithQuickReplies(
        recipientId,
        "Inside Dhaka: 1-2 days (৳60). Outside Dhaka: 3-5 days via courier (৳120). Cash on delivery available. ঢাকা শহরে ১-২ দিনে ডেলিভারি (৳৬০)। ঢাকার বাইরে ৩-৫ দিনে (৳১২০)। কডি সুবিধা আছে।",
      );
    case "STOCK":
      return sendTextWithQuickReplies(
        recipientId,
        "Most popular items are kept in ready stock. Type the product name and we will confirm availability instantly. জনপ্রিয় পণ্যের স্টক থাকে, দয়া করে পণ্যের নাম লিখুন।",
      );
    case "HUMAN":
      await sendText(
        recipientId,
        "Thanks for the update! A human teammate has been notified and will respond as fast as possible. জরুরি অনুরোধ গ্রহণ করা হয়েছে।",
      );
      return sendTextWithQuickReplies(
        recipientId,
        "Is there anything else you would like to know while we connect you?",
      );
    case "UNKNOWN":
    default:
      return sendTextWithQuickReplies(
        recipientId,
        "I didn\u2019t catch that. Try again with pricing, delivery, stock, or tap a menu option below.\n\nদুঃখিত, ঠিক বুঝতে পারিনি। দাম, ডেলিভারি, স্টক অথবা মেন্যু থেকে একটি অপশন দিন।",
      );
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const mode = searchParams.get("hub.mode");
  const token = searchParams.get("hub.verify_token");
  const challenge = searchParams.get("hub.challenge");

  if (mode === "subscribe" && token === VERIFY_TOKEN && challenge) {
    return new Response(challenge, { status: 200 });
  }

  return NextResponse.json({ error: "Forbidden" }, { status: 403 });
}

export async function POST(request: NextRequest) {
  const rawBody = await request.text();
  const signature = request.headers.get("x-hub-signature-256");

  if (!verifySignature(signature, rawBody)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 403 });
  }

  let payload: MessengerWebhookBody | null = null;

  try {
    payload = JSON.parse(rawBody) as MessengerWebhookBody;
  } catch (error) {
    console.error("[Messenger] Failed to parse webhook payload", error);
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }

  if (payload.object !== "page") {
    return NextResponse.json({ status: "ignored" }, { status: 200 });
  }

  const handling: Promise<void>[] = [];

  for (const entry of payload.entry ?? []) {
    for (const event of entry.messaging ?? []) {
      const senderId = event.sender?.id;
      if (!senderId) {
        continue;
      }

      const payloadKey =
        event.message?.quick_reply?.payload ?? event.postback?.payload ?? "";

      if (payloadKey === "GET_STARTED" || payloadKey === "MAIN_MENU") {
        handling.push(handleIntent(senderId, "MAIN_MENU").then(() => {}));
        continue;
      }

      if (payloadKey) {
        handling.push(handleIntent(senderId, payloadKey as QuickReplyIntent).then(() => {}));
        continue;
      }

      const messageText = event.message?.text ?? "";
      const intent = detectIntent(messageText);
      handling.push(handleIntent(senderId, intent).then(() => {}));
    }
  }

  await Promise.all(handling);

  return NextResponse.json({ status: "ok" }, { status: 200 });
}
