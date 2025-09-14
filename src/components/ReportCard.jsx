import React from "react";

export default function ReportCard({ r }) {
  return (
    <div className="bg-white border rounded-xl p-4 flex gap-4 items-start">
      <div className="flex-1">
        <h4 className="font-semibold">{r.title}</h4>
        <div className="text-sm text-gray-500">{new Date(r.createdAt).toLocaleString()}</div>
        <p className="mt-2 text-sm">{r.description}</p>
        <div className="mt-2 text-xs text-gray-600">Type: {r.type} · Source: {r.source} · Verified: {r.verified ? "Yes" : "No"}</div>
      </div>
      <div className="w-32">
        {r.media ? (
          r.media.type.startsWith("image") ? (
            <img src={r.media.data} alt="" className="max-h-24 rounded" />
          ) : (
            <video src={r.media.data} controls className="max-h-24 rounded" />
          )
        ) : (
          <div className="text-sm text-gray-400">No media</div>
        )}
      </div>
    </div>
  );
}
