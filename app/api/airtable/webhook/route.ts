import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import Airtable from "airtable";

// Environment variables
const AIRTABLE_API_TOKEN = process.env.AIRTABLE_API_KEY;
const WEBHOOK_SECRET = process.env.WEBHOOK_SECRET;
const AIRTABLE_BASE_ID = process.env.AIRTABLE_BASE_ID;
export const runtime = "nodejs"; // Instead of Edge runtime
export const maxDuration = 60;
const airtable = new Airtable({
  apiKey: process.env.AIRTABLE_API_KEY || "",
});
const base = airtable.base(process.env.AIRTABLE_BASE_ID || "");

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
    console.log(JSON.stringify(data, null, 2), "payload");
    return data;
  } catch (error) {
    console.error("Error fetching webhook payloads:", error);
    throw error;
  }
}

// Process the webhook payloads
async function processPayloads(payloads: any[]) {
  console.log(`Processing ${payloads.length} payloads`);

  const approvedRecords: any[] = [];

  for (const payload of payloads) {
    const { changedTablesById, timestamp } = payload;
    if (!changedTablesById) continue;

    for (const tableId in changedTablesById) {
      const table = changedTablesById[tableId];
      const { changedRecordsById } = table; // Directly access changedRecordsById
      if (!changedRecordsById) continue;

      for (const recordId in changedRecordsById) {
        const record = changedRecordsById[recordId];

        // Extract status and HasReflected field
        const currentStatus =
          record.current?.cellValuesByFieldId?.["fldvgzGLQGMmN5HQt"];
        const hasReflected =
          record.current?.cellValuesByFieldId?.["fld4ofZOYZZCYcTVT"];

        // Add detailed debugging for the HasReflected field
        console.log(
          `[${timestamp}] Record ${recordId} HasReflected value:`,
          hasReflected
        );
        console.log(`HasReflected type: ${typeof hasReflected}`);

        if (!currentStatus) {
          console.log(
            `[${timestamp}] Record ${recordId} has no status, skipping`
          );
          continue;
        }

        console.log(
          `[${timestamp}] Record ${recordId} status: "${currentStatus.name}" (${currentStatus.id})`
        );

        // Check if the record was just approved AND hasn't been reflected yet
        const isApproved =
          currentStatus.id === "selAcmIfZG2VHX7hS" &&
          currentStatus.name === "Approved";
        const notReflected = hasReflected !== "Yes";

        console.log(
          `Record ${recordId} - Is Approved: ${isApproved}, Not Reflected: ${notReflected}`
        );

        if (isApproved && notReflected) {
          console.log(`Processing approval action for record ${recordId}`);

          // Extract relevant fields
          const week =
            record.unchanged?.cellValuesByFieldId?.["fldPxvBTQv7Za6zct"];
          const hours =
            record.unchanged?.cellValuesByFieldId?.["fldkT3sIpUJMcgGmI"];
          const studentRecords =
            record.unchanged?.cellValuesByFieldId?.["flddkOxQdrtJdsFrD"];

          let studentId = null;
          let studentName = null;
          if (studentRecords && studentRecords.length > 0) {
            studentId = studentRecords[0].id;
            studentName = studentRecords[0].name;
          }

          console.log({
            recordId,
            week,
            hours,
            studentId,
            studentName,
            timestamp,
            hasReflected,
          });

          // Only update the student's attendance if it hasn't been reflected
          if (studentId && week && hours) {
            try {
              await updateAttendance(studentId, week, hours);
              console.log(
                `Successfully updated attendance for student ${studentId}, week ${week} with ${hours} hours`
              );

              // Mark the record as reflected after successful update
              await markAsReflected(recordId);

              // Add to approvedRecords for tracking
              approvedRecords.push({
                recordId,
                studentId,
                week,
                hours,
                timestamp,
              });
            } catch (error) {
              console.error(
                `Failed to update attendance for student ${studentId}:`,
                error
              );
            }
          } else {
            console.warn(
              `Missing required data for attendance update. StudentID: ${studentId}, Week: ${week}, Hours: ${hours}`
            );
          }
        } else {
          console.log(
            `Record ${recordId} - Skipped: Already processed or not approved`
          );
        }
      }
    }
  }

  console.log(`Found ${approvedRecords.length} newly approved records`);
  return approvedRecords;
}
async function markAsReflected(recordId: string) {
  return new Promise<void>((resolve, reject) => {
    console.log(`Marking record ${recordId} as reflected`);

    base("Attendance").update(
      [
        {
          id: recordId,
          fields: {
            HasReflected: "Yes",
          },
        },
      ],
      (err, records) => {
        if (err) {
          console.error(
            "Airtable Update Error when marking as reflected:",
            err
          );
          reject(err);
          return;
        }
        console.log(
          `Successfully marked record ${recordId} as reflected:`,
          records
        );
        resolve();
      }
    );
  });
}

async function updateAttendance(
  studentId: string,
  week: string,
  hours: string
) {
  return new Promise<void>((resolve, reject) => {
    if (!studentId) {
      reject(new Error("Invalid Student ID"));
      return;
    }

    console.log(`Updating student ${studentId} with Week ${week} = ${hours}`);

    base("Monthly records").update(
      [
        {
          id: studentId,
          fields: {
            [`Week ${week}`]: hours,
          },
        },
      ],
      (err, records) => {
        if (err) {
          console.error("Airtable Update Error:", err);
          reject(err);
          return;
        }
        console.log(`Successfully updated student ${studentId}:`, records);
        resolve();
      }
    );
  });
}
// Add this function to refresh the webhook
async function refreshWebhook(baseId: string, webhookId: string) {
  try {
    console.log(`Refreshing webhook ${webhookId} for base ${baseId}`);

    const response = await fetch(
      `https://api.airtable.com/v0/bases/${baseId}/webhooks/${webhookId}/refresh`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${AIRTABLE_API_TOKEN}`,
          "Content-Type": "application/json",
        },
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Failed to refresh webhook:", errorText);
      throw new Error(
        `Failed to refresh webhook: ${response.status} - ${errorText}`
      );
    }

    const data = await response.json();
    console.log(
      "Webhook refreshed successfully. New expiration:",
      data.expirationTime
    );
    return data;
  } catch (error) {
    console.error("Error refreshing webhook:", error);
    throw error;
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
        await processPayloads(payloadResponse.payloads);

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

          await processPayloads(additionalPayloads.payloads);
          cursor = additionalPayloads.cursor;
          mightHaveMore = additionalPayloads.mightHaveMore;
        }
      }

      // Refresh the webhook to extend its expiration
      await refreshWebhook(baseId, webhookId);
      console.log("Webhook refreshed successfully");

      console.log("All webhook payloads processed successfully.");
    } catch (error) {
      console.error("Error processing webhook:", error);
    }

    console.log("Webhook processing completed.");
    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("Error handling webhook:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
