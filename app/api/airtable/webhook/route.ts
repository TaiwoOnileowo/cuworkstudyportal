// app/api/airtable-webhook/route.ts
import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

// Environment variables
const AIRTABLE_API_TOKEN = process.env.AIRTABLE_API_KEY;
const WEBHOOK_SECRET = process.env.WEBHOOK_SECRET;
const AIRTABLE_BASE_ID = process.env.AIRTABLE_BASE_ID;
export const runtime = "nodejs"; // Instead of Edge runtime
export const maxDuration = 60;
// Verify the webhook signature
function verifyWebhookSignature(body: string, signature: string): boolean {
  try {
    const macSecretDecoded = Buffer.from(WEBHOOK_SECRET || "", "base64");
    const hmac = crypto.createHmac("sha256", macSecretDecoded);
    hmac.update(body, "ascii");
    const expectedContentHmac = "hmac-sha256=" + hmac.digest("hex");

    return expectedContentHmac === signature;
  } catch (error) {
    console.error("Error verifying webhook signature:", error);
    return false;
  }
}

// Fetch webhook payloads
async function fetchWebhookPayloads(
  baseId: string,
  webhookId: string,
  cursor?: number
) {
  try {
    const url = new URL(
      `https://api.airtable.com/v0/bases/${baseId}/webhooks/${webhookId}/payloads`
    );

    // Add cursor if provided
    if (cursor) {
      url.searchParams.append("cursor", cursor.toString());
    }

    console.log(`Fetching payloads from: ${url.toString()}`);

    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${AIRTABLE_API_TOKEN}`,
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Failed to fetch webhook payloads:", errorText);
      throw new Error(
        `Failed to fetch webhook payloads: ${response.status} - ${errorText}`
      );
    }

    const data = await response.json();
    // console.log("Payload response:", JSON.stringify(data, null, 2));
    return data;
  } catch (error) {
    console.error("Error fetching webhook payloads:", error);
    throw error;
  }
}

// Process the webhook payloads
function processPayloads(payloads: any[]) {
  console.log(`Processing ${payloads.length} payloads`);

  for (const payload of payloads) {
    const { changedTablesById, timestamp } = payload;
    if (!changedTablesById) continue;

    for (const tableId in changedTablesById) {
      const table = changedTablesById[tableId];
      const { changedViewsById } = table;
      if (!changedViewsById) continue;

      for (const viewId in changedViewsById) {
        const view = changedViewsById[viewId];
        const { changedRecordsById } = view;
        if (!changedRecordsById) continue;

        for (const recordId in changedRecordsById) {
          const record = changedRecordsById[recordId];

          // Get current status if exists
          const currentStatus =
            record.current?.cellValuesByFieldId?.["fldvgzGLQGMmN5HQt"];
          if (!currentStatus) continue;

          console.log(
            `[${timestamp}] Record ${recordId} status: "${currentStatus.name}" (${currentStatus.id})`
          );

          // Here, implement your business logic based on the status
          // For example:
          if (
            currentStatus.id === "selAcmIfZG2VHX7hS" &&
            currentStatus.name === "Approved"
          ) {
            console.log(`Processing approval action for record ${recordId}`);
            // Add your approval logic here
          } else if (
            currentStatus.id === "selG4EnNsmFNHVxar" &&
            currentStatus.name === "Pending"
          ) {
            console.log(`Processing pending action for record ${recordId}`);
            // Add your pending logic here
          }
        }
      }
    }
  }
}
export async function POST(request: NextRequest) {
  console.log("Webhook endpoint called");

  try {
    // Get the raw request body
    const bodyText = await request.text();
    console.log("Raw request body:", bodyText);

    const body = JSON.parse(bodyText);
    console.log("Parsed request body:", body);

    // Get the signature from headers
    const signature = request.headers.get("X-Airtable-Content-MAC");
    console.log("Signature:", signature);

    // Verify the signature
    if (!signature || !verifyWebhookSignature(bodyText, signature)) {
      console.error("Invalid webhook signature");
      return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
    }

    // Extract base ID and webhook ID from the notification
    const { base, webhook, timestamp } = body;
    const baseId = base.id;
    const webhookId = webhook.id;

    console.log(
      `Received webhook notification: Base ID ${baseId}, Webhook ID ${webhookId}, Timestamp ${timestamp}`
    );

    try {
      console.log("Starting to fetch webhook payloads");
      // Fetch the webhook payloads
      const payloadResponse = await fetchWebhookPayloads(baseId, webhookId);

      if (!payloadResponse.payloads || payloadResponse.payloads.length === 0) {
        console.log("No payloads returned");
      } else {
        // Process the payloads
        processPayloads(payloadResponse.payloads);

        // Check if there are more payloads
        let cursor = payloadResponse.cursor;
        let mightHaveMore = payloadResponse.mightHaveMore;

        // Fetch additional payloads if available
        while (mightHaveMore) {
          console.log(`Fetching more payloads with cursor: ${cursor}`);
          const additionalPayloads = await fetchWebhookPayloads(
            baseId,
            webhookId,
            cursor
          );

          processPayloads(additionalPayloads.payloads);
          cursor = additionalPayloads.cursor;
          mightHaveMore = additionalPayloads.mightHaveMore;
        }
      }

      console.log("All webhook payloads processed successfully.");
    } catch (error) {
      console.error("Error processing webhook:", error);
    }

    console.log("Webhook processing started.");
    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("Error handling webhook:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
