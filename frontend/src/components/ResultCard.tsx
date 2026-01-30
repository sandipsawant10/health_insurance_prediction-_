import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface ResultProps {
  result: {
    response: {
      predicted_category: string;
      confidence: number;
      class_probabilities: Record<string, number>;
    };
  };
}

export default function ResultCard({ result }: ResultProps) {
  return (
    <Card className="mt-8 border border-orange-100">
      <CardHeader className="border-b border-orange-100 bg-orange-50/60">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg text-gray-800">Prediction Result</CardTitle>
          <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700">
            AI Insight
          </span>
        </div>
      </CardHeader>

      <CardContent className="pt-6 space-y-6">
        <div className="rounded-md border border-orange-100 bg-white px-5 py-4 shadow-sm">
          <p className="text-xs uppercase tracking-wide text-orange-600">
            Predicted Category
          </p>
          <p className="mt-2 text-3xl font-bold text-gray-900">
            {result.response.predicted_category}
          </p>
        </div>

        <div className="rounded-md border border-gray-100 bg-white px-5 py-4 shadow-sm">
          <p className="text-xs uppercase tracking-wide text-gray-500">
            Model Confidence
          </p>
          <div className="mt-3 flex items-center gap-4">
            <p className="text-2xl font-semibold text-gray-800">
              {(result.response.confidence * 100).toFixed(2)}%
            </p>
            <div className="flex-1 rounded-full bg-gray-200 h-3">
              <div
                className="h-3 rounded-full bg-orange-500 transition-all duration-500"
                style={{
                  width: `${result.response.confidence * 100}%`,
                }}
              />
            </div>
          </div>
        </div>

        <div className="rounded-md border border-gray-100 bg-white px-5 py-4 shadow-sm">
          <p className="text-xs uppercase tracking-wide text-gray-500">
            All Probabilities
          </p>
          <div className="mt-4 space-y-3">
            {Object.entries(result.response.class_probabilities).map(
              ([className, probability]) => (
                <div key={className}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-medium text-gray-700">
                      {className}
                    </span>
                    <span className="text-sm font-semibold text-gray-600">
                      {(probability * 100).toFixed(1)}%
                    </span>
                  </div>

                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div
                      className="h-2.5 rounded-full bg-orange-400 transition-all duration-500"
                      style={{
                        width: `${probability * 100}%`,
                      }}
                    />
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
