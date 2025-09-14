import React, { useState } from "react";
import { extractKeywords, scoreSentiment, topicsFromText } from "../utils/nlp";
import { v4 as uuidv4 } from "uuid";
import { saveReport } from "../utils/storage";

/**
 * You can paste text from Twitter / Facebook public posts in the text area
 * and press 'Analyze & Ingest' to create a synthetic 'social media report'
 */
export default function SocialFeed({ onIngest }) {
  const [text, setText] = useState("");

  const ingest = () => {
    if (!text.trim()) return alert("Enter some text from a public social post.");
    const keywords = extractKeywords(text);
    const sentiment = scoreSentiment(text);
    const topics = topicsFromText(text);

    // For this prototype create a synthetic report near a sample coastal location (you can edit)
    const report = {
      id: uuidv4(),
      title: "Social post ingestion",
      description: text.slice(0, 250),
      type: topics[0] || "social",
      lat: 12.920, // sample coordinates — in production you'd parse geo or infer from post
      lng: 77.641,
      media: null,
      source: "social",
      verified: false,
      createdAt: new Date().toISOString(),
      metadata: { keywords, sentiment, topics },
    };

    saveReport(report);
    if (onIngest) onIngest(report);
    setText("");
    alert("Social post ingested as a report (saved locally). Keywords: " + keywords.join(", ") + " Sentiment: " + sentiment);
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow space-y-2">
      <h3 className="font-semibold">Social Feed Analyzer (demo)</h3>
      <textarea value={text} onChange={(e)=>setText(e.target.value)} rows={4} className="w-full border rounded p-2" placeholder="Paste public Twitter / Facebook / YouTube comment text here to analyze..." />
      <div className="flex justify-end gap-2">
        <button onClick={()=>setText("")} className="px-3 py-2 border rounded">Clear</button>
        <button onClick={ingest} className="px-3 py-2 bg-sky-500 text-white rounded">Analyze & Ingest</button>
      </div>
      <div className="text-xs text-gray-500 mt-2">
        This is a demo NLP module: extracts keywords, a naive sentiment score and topics. Replace with a proper NLP pipeline in production.
      </div>
    </div>
  );
}
