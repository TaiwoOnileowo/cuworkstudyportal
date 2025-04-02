// app/api/airtable-webhook/route.ts
import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

// Environment variables
const AIRTABLE_API_TOKEN = process.env.AIRTABLE_API_KEY;
const WEBHOOK_SECRET = process.env.WEBHOOK_SECRET;
const AIRTABLE_BASE_ID = process.env.AIRTABLE_BASE_ID;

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
async function fetchWebhookPayloads(baseId: string, webhookId: string) {
  try {
    const response = await fetch(
      `https://api.airtable.com/v0/bases/${baseId}/webhooks/${webhookId}/payloads`,
      {
        headers: {
          Authorization: `Bearer ${AIRTABLE_API_TOKEN}`,
          "Content-Type": "application/json",
        },
      }
    );

    if (!response.ok) {
      console.error("Failed to fetch webhook payloads:", await response.text());
      throw new Error(`Failed to fetch webhook payloads: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Error fetching webhook payloads:", error);
    throw error;
  }
}

// Process the webhook payloads
function processPayloads(payloads: any[]) {
  // Process each payload
  for (const payload of payloads) {
    console.log("Processing payload:", payload);

    // Extract data based on payload type
    if (payload.type === "tableData") {
      // Handle record updates
      const { changedTablesById } = payload;

      for (const tableId in changedTablesById) {
        const table = changedTablesById[tableId];

        // Process changed records
        if (table.changedRecordsById) {
          for (const recordId in table.changedRecordsById) {
            const record = table.changedRecordsById[recordId];

            // Check if the status field was updated
            // Adjust 'fldXXXXXXXXXXXXXXXX' to your actual status field ID
            if (record.current.cellValuesByFieldId?.["fldvgzGLQGMmN5HQt"]) {
              const newStatus =
                record.current.cellValuesByFieldId["fldvgzGLQGMmN5HQt"];
              const previousStatus =
                record.previous?.cellValuesByFieldId?.["fldvgzGLQGMmN5HQt"];

              console.log(
                `Record ${recordId} status changed from "${previousStatus}" to "${newStatus}"`
              );

              // Here you can add your custom logic based on the status change
              // For example, send notifications, update other systems, etc.
            }
          }
        }
      }
    }
  }
}

export async function POST(request: NextRequest) {
  try {
    // Get the raw request body
    const bodyText = await request.text();
    const body = JSON.parse(bodyText);

    // Get the signature from headers
    const signature = request.headers.get("X-Airtable-Content-MAC");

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

    // Process the webhook asynchronously
    // We respond immediately to acknowledge receipt as required by Airtable
    setTimeout(async () => {
      try {
        // Fetch the webhook payloads
        const payloadResponse = await fetchWebhookPayloads(baseId, webhookId);
        console.log(payloadResponse, "payloadresponse");
        // Process the payloads
        processPayloads(payloadResponse.payloads);

        // Check if there are more payloads
        let cursor = payloadResponse.cursor;
        let mightHaveMore = payloadResponse.mightHaveMore;

        // Fetch additional payloads if available
        while (mightHaveMore) {
          const additionalPayloads = await fetchWebhookPayloads(
            baseId,
            webhookId
            // You may want to add a cursor parameter here
            // This would require modifying the fetchWebhookPayloads function
          );

          processPayloads(additionalPayloads.payloads);
          cursor = additionalPayloads.cursor;
          mightHaveMore = additionalPayloads.mightHaveMore;
        }

        console.log("All webhook payloads processed successfully.");
      } catch (error) {
        console.error("Error processing webhook:", error);
      }
    }, 100);
    console.log("Webhook processing started.");
    // Respond immediately with 200 to acknowledge receipt
    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("Error handling webhook:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
