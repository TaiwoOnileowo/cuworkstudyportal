import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

// Environment variables
const AIRTABLE_API_TOKEN = process.env.AIRTABLE_API_KEY;
const CRON_SECRET = process.env.CRON_SECRET; // Add this to your environment variables
const AIRTABLE_BASE_ID = process.env.AIRTABLE_BASE_ID;
const AIRTABLE_WEBHOOK_ID = process.env.AIRTABLE_WEBHOOK_ID; // Add this to your environment variables

export const runtime = "nodejs";
export const maxDuration = 30; // Set an appropriate timeout

// Function to refresh the webhook (same as in your main file)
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

// Function to get all active webhooks for a base
async function getWebhooks(baseId: string) {
  try {
    console.log(`Fetching webhooks for base ${baseId}`);

    const response = await fetch(
      `https://api.airtable.com/v0/bases/${baseId}/webhooks`,
      {
        headers: {
          Authorization: `Bearer ${AIRTABLE_API_TOKEN}`,
          "Content-Type": "application/json",
        },
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Failed to fetch webhooks:", errorText);
      throw new Error(
        `Failed to fetch webhooks: ${response.status} - ${errorText}`
      );
    }

    const data = await response.json();
    console.log(`Found ${data.webhooks?.length || 0} webhooks`);
    return data.webhooks || [];
  } catch (error) {
    console.error("Error fetching webhooks:", error);
    throw error;
  }
}

// GET and POST handlers for flexibility
export async function GET(request: NextRequest) {
  return handleRequest(request);
}

export async function POST(request: NextRequest) {
  return handleRequest(request);
}

async function handleRequest(request: NextRequest) {
  console.log("Webhook refresh endpoint called");

  try {
    // Verify the request is authorized with a secret
    // const secretKey = request.nextUrl.searchParams.get("key");

    // if (!secretKey || secretKey !== CRON_SECRET) {
    //   console.error("Unauthorized refresh attempt");
    //   return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    // }

    const baseId = AIRTABLE_BASE_ID;

    if (!baseId) {
      return NextResponse.json(
        { error: "Base ID not configured" },
        { status: 500 }
      );
    }

    // Check if a specific webhook ID is provided in the environment
    // If yes, refresh just that webhook
    if (AIRTABLE_WEBHOOK_ID) {
      const webhookId = AIRTABLE_WEBHOOK_ID;
      console.log(`Refreshing specific webhook ${webhookId}`);

      const refreshResult = await refreshWebhook(baseId, webhookId);

      return NextResponse.json({
        success: true,
        message: "Webhook refreshed successfully",
        expirationTime: refreshResult.expirationTime,
      });
    }
    // Otherwise, fetch all webhooks and refresh them all
    else {
      const webhooks = await getWebhooks(baseId);
      console.log(`Found ${webhooks.length} webhooks to refresh`);

      const results = [];

      for (const webhook of webhooks) {
        console.log(`Refreshing webhook ${webhook.id}`);
        try {
          const refreshResult = await refreshWebhook(baseId, webhook.id);
          results.push({
            webhookId: webhook.id,
            success: true,
            expirationTime: refreshResult.expirationTime,
          });
        } catch (error: any) {
          console.error(`Failed to refresh webhook ${webhook.id}:`, error);
          results.push({
            webhookId: webhook.id,
            success: false,
            error: error.message,
          });
        }
      }

      return NextResponse.json({
        success: true,
        message: `Refreshed ${results.filter((r) => r.success).length} out of ${
          webhooks.length
        } webhooks`,
        results,
      });
    }
  } catch (error: any) {
    console.error("Error in webhook refresh endpoint:", error);
    return NextResponse.json(
      {
        error: "Internal server error",
        message: error.message,
      },
      { status: 500 }
    );
  }
}
