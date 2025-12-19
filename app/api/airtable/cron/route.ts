import { NextRequest, NextResponse } from "next/server";
import Airtable from "airtable";

// Environment variables
const AIRTABLE_API_TOKEN = process.env.AIRTABLE_API_KEY;
const AIRTABLE_BASE_ID = process.env.AIRTABLE_BASE_ID;

export const runtime = "nodejs";
export const maxDuration = 60;

const airtable = new Airtable({
  apiKey: AIRTABLE_API_TOKEN || "",
});
const base = airtable.base(AIRTABLE_BASE_ID || "");

// Function to fetch approved attendance records that haven't been reflected
async function fetchApprovedAttendanceRecords() {
  return new Promise<any[]>((resolve, reject) => {
    const records: any[] = [];

    console.log(
      "Fetching approved attendance records that haven't been reflected..."
    );

    base("Attendance")
      .select({
        filterByFormula: `AND(
          {Status} = 'Approved',
          {HasReflected} != 'Yes'
        )`,
        fields: ["Status", "HasReflected", "Week", "Hours", "Student"],
      })
      .eachPage(
        (pageRecords, fetchNextPage) => {
          pageRecords.forEach((record) => {
            records.push({
              id: record.id,
              status: record.get("Status"),
              hasReflected: record.get("HasReflected"),
              week: record.get("Week"),
              hours: record.get("Hours"),
              student: record.get("Student"), // This will be an array with student record links
            });
          });
          fetchNextPage();
        },
        (err) => {
          if (err) {
            console.error("Error fetching attendance records:", err);
            reject(err);
          } else {
            console.log(`Found ${records.length} approved records to process`);
            resolve(records);
          }
        }
      );
  });
}

// Function to update student attendance
async function updateStudentAttendance(
  studentId: string,
  week: string,
  hours: string
) {
  return new Promise<void>((resolve, reject) => {
    if (!studentId || !week || !hours) {
      reject(
        new Error(
          `Invalid data: StudentID: ${studentId}, Week: ${week}, Hours: ${hours}`
        )
      );
      return;
    }

    console.log(
      `Updating student ${studentId} with Week ${week} = ${hours} hours`
    );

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
          console.error("Error updating student attendance:", err);
          reject(err);
          return;
        }
        console.log(`Successfully updated student ${studentId} attendance`);
        resolve();
      }
    );
  });
}

// Function to mark attendance record as reflected
async function markAttendanceAsReflected(recordId: string) {
  return new Promise<void>((resolve, reject) => {
    console.log(`Marking attendance record ${recordId} as reflected`);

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
          console.error("Error marking record as reflected:", err);
          reject(err);
          return;
        }
        console.log(`Successfully marked record ${recordId} as reflected`);
        resolve();
      }
    );
  });
}

// Main processing function
async function processApprovedAttendance() {
  try {
    // Fetch all approved attendance records that haven't been reflected
    const attendanceRecords = await fetchApprovedAttendanceRecords();

    if (attendanceRecords.length === 0) {
      console.log("No approved attendance records to process");
      return { processed: 0, errors: [] };
    }

    const processed: any[] = [];
    const errors: any[] = [];

    // Process each record
    for (const record of attendanceRecords) {
      try {
        const { id, week, hours, student } = record;

        // Extract student ID from the linked record
        let studentId = null;

        if (student && student.length > 0) {
          studentId = student[0]; // Airtable linked records return as array of IDs
        }

        if (!studentId || !week || !hours) {
          console.warn(`Skipping record ${id} - missing required data:`, {
            studentId,
            week,
            hours,
          });
          errors.push({
            recordId: id,
            error: "Missing required data",
            data: { studentId, week, hours },
          });
          continue;
        }

        // Update student attendance
        await updateStudentAttendance(studentId, week, hours);

        // Mark the attendance record as reflected
        await markAttendanceAsReflected(id);

        processed.push({
          recordId: id,
          studentId,
          week,
          hours,
          timestamp: new Date().toISOString(),
        });

        console.log(
          `Successfully processed record ${id} for student ${studentId}`
        );
      } catch (error) {
        console.error(`Error processing record ${record.id}:`, error);
        errors.push({
          recordId: record.id,
          error: error instanceof Error ? error.message : "Unknown error",
          data: record,
        });
      }
    }

    return {
      processed: processed.length,
      errors: errors.length,
      processedRecords: processed,
      errorDetails: errors,
    };
  } catch (error) {
    console.error("Error in processApprovedAttendance:", error);
    throw error;
  }
}

// API route handler
export async function POST(request: NextRequest) {
  console.log("Cron job attendance processing started");

  try {
    // Process approved attendance records
    const result = await processApprovedAttendance();

    console.log("Cron job completed successfully:", result);

    return NextResponse.json(
      {
        success: true,
        message: "Attendance processing completed",
        ...result,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error in cron job:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Internal server error",
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  console.log("Manual attendance processing triggered");

  try {
    const result = await processApprovedAttendance();

    return NextResponse.json(
      {
        success: true,
        message: "Attendance processing completed (manual trigger)",
        ...result,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error in manual processing:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Internal server error",
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
