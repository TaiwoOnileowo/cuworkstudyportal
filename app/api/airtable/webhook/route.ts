// app/api/airtable-webhook/route.ts
import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

// Environment variables
const AIRTABLE_API_TOKEN = process.env.AIRTABLE_API_KEY;
const WEBHOOK_SECRET = process.env.WEBHOOK_SECRET;
const AIRTABLE_BASE_ID = process.env.AIRTABLE_BASE_ID;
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
// Fetch webhook payloads - enhanced error handling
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
    console.log(
      `Using API key: ${AIRTABLE_API_TOKEN ? "Key exists" : "No API key found"}`
    );

    // Try with a timeout to catch hanging requests
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000); // 15 second timeout

    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${AIRTABLE_API_TOKEN}`,
        "Content-Type": "application/json",
      },
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    console.log(`Response status: ${response.status} ${response.statusText}`);

    if (!response.ok) {
      const errorText = await response.text();
      console.error(
        `Failed to fetch webhook payloads: Status ${response.status} - ${errorText}`
      );
      throw new Error(
        `Failed to fetch webhook payloads: ${response.status} - ${errorText}`
      );
    }

    const data = await response.json();
    console.log("Payload response received successfully");
    return data;
  } catch (error: any) {
    console.error("Error fetching webhook payloads:", error);
    if (error.name === "AbortError") {
      console.error("Request timed out after 15 seconds");
    }
    throw error;
  }
}

// Process the webhook payloads
function processPayloads(payloads: any[]) {
  console.log(`Processing ${payloads.length} payloads`);

  // Process each payload
  for (const payload of payloads) {
    console.log("Payload type:", payload.type);
    console.log("Payload action metadata:", payload.actionMetadata);

    // Extract data based on payload type
    if (payload.type === "tableData") {
      // Handle record updates
      const { changedTablesById } = payload;

      if (!changedTablesById) {
        console.log("No changedTablesById in payload");
        continue;
      }

      for (const tableId in changedTablesById) {
        console.log(`Processing changes for table: ${tableId}`);
        const table = changedTablesById[tableId];

        // Process changed records
        if (table.changedRecordsById) {
          for (const recordId in table.changedRecordsById) {
            console.log(`Processing record: ${recordId}`);
            const record = table.changedRecordsById[recordId];

            // Log the entire record for debugging
            console.log("Record data:", JSON.stringify(record, null, 2));

            // Check if the status field was updated
            if (record.current?.cellValuesByFieldId?.["fldvgzGLQGMmN5HQt"]) {
              const newStatus =
                record.current.cellValuesByFieldId["fldvgzGLQGMmN5HQt"];
              const previousStatus =
                record.previous?.cellValuesByFieldId?.["fldvgzGLQGMmN5HQt"];

              console.log(
                `Record ${recordId} status changed from "${previousStatus}" to "${newStatus}"`
              );

              // Here you can add your custom logic based on the status change
              // For example, send notifications, update other systems, etc.
            } else {
              console.log(
                `Status field not found or not updated in record ${recordId}`
              );
            }
          }
        } else {
          console.log("No changedRecordsById in table");
        }
      }
    } else {
      console.log(`Unhandled payload type: ${payload.type}`);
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

    // Respond immediately with 200 to acknowledge receipt
    // This should be done before async processing to ensure Airtable gets a timely response
    const response = NextResponse.json({ success: true }, { status: 200 });

    // Process the webhook without setTimeout
    // This is important in serverless environments where setTimeout may not behave as expected
    (async () => {
      try {
        console.log("Starting to fetch webhook payloads");
        // Fetch the webhook payloads
        const payloadResponse = await fetchWebhookPayloads(baseId, webhookId);

        if (
          !payloadResponse.payloads ||
          payloadResponse.payloads.length === 0
        ) {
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
    })();

    console.log("Webhook processing started.");
    return response;
  } catch (error) {
    console.error("Error handling webhook:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
