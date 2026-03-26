"use client";

import { updateApplicationStatus } from "@/lib/actions/airtable.action";
import { generatePlacementLetters } from "@/lib/actions/mail-merge.action";
import { useState } from "react";

interface MailMergeResult {
  success: boolean;
  message: string;
  processed: number;
  total: number;
  errors: string[];
  updatedRecords: number;
}

export default function MailMergeInterface() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<MailMergeResult | null>(null);

  const templateUrl =
    "https://cnl86i1ein.ufs.sh/f/lnnVrA5FGDasa77SnmSW7kioKgDqIj0PJeLYXC8wy319NtRm";
  const handleStartMailMerge = async () => {
    setIsProcessing(true);
    setResult(null);

    try {
      const result = await updateApplicationStatus()
      // const result = await generatePlacementLetters(templateUrl);
      alert("Application statuses updated successfully.");
      // setResult(result);

      // if (result.success) {
      //   alert(`Mail merge completed! Generated ${result.processed} letters.`);
      // } else {
      //   alert(`Mail merge failed: ${result.message}`);
      // }
    } catch (error) {
      alert(`Error: ${error}`);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl text-white font-bold mb-6">
        Placement Letter Generator
      </h1>

      {/* Mail Merge Controls */}
      <div className="bg-white p-6 rounded-lg shadow mb-6">
        <h2 className="text-lg font-semibold mb-4">2. Generate Letters</h2>
        <button
          onClick={handleStartMailMerge}
          disabled={!templateUrl || isProcessing}
          className={`px-6 py-2 rounded ${
            !templateUrl || isProcessing
              ? "bg-gray-300 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700 text-white"
          }`}
        >
          {isProcessing ? "Generating Letters..." : "Start Mail Merge"}
        </button>
      </div>

      {/* Results */}
      {result && (
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold mb-4">Results</h2>
          <div
            className={`p-4 rounded ${
              result.success ? "bg-green-50" : "bg-red-50"
            }`}
          >
            <p
              className={`font-medium ${
                result.success ? "text-green-800" : "text-red-800"
              }`}
            >
              {result.message}
            </p>
            {result.success && (
              <div className="mt-2 text-sm text-green-700">
                <p>
                  Processed: {result.processed} of {result.total} students
                </p>
                <p>Updated records: {result.updatedRecords}</p>
              </div>
            )}
            {result.errors.length > 0 && (
              <div className="mt-4">
                <p className="font-medium text-red-800">Errors:</p>
                <ul className="list-disc list-inside text-sm text-red-700">
                  {result.errors.map((error, index) => (
                    <li key={index}>{error}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Template Instructions */}
      <div className="bg-gray-50 p-6 rounded-lg mt-6">
        <h3 className="font-semibold mb-2">Template Instructions</h3>
        <p className="text-sm text-gray-600 mb-2">
          Use these placeholders in your Word template (with double curly
          braces):
        </p>
        <ul className="text-sm text-gray-600 list-disc list-inside">
          <li>{"{{fullName}}"} - Student's full name</li>
          <li>{"{{matricNumber}}"} - Student's matric number</li>
          <li>{"{{program}}"} - Student's program</li>
          <li>{"{{level}}"} - Student's level</li>
          <li>{"{{placement}}"} - Placement company/organization</li>
          <li>{"{{currentDate}}"} - Current date</li>
        </ul>
      </div>
    </div>
  );
}
