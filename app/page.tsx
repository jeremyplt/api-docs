"use client";
import { useState } from "react";

interface Endpoint {
  method: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
  path: string;
  description: string;
  params?: { name: string; type: string; required: boolean; description: string }[];
  body?: string;
  response?: string;
  tags: string[];
}

const ENDPOINTS: Endpoint[] = [
  {
    method: "GET", path: "/api/users", description: "List all users",
    params: [{ name: "limit", type: "number", required: false, description: "Max results (default 20)" }, { name: "offset", type: "number", required: false, description: "Pagination offset" }],
    response: '[\n  {\n    "id": "abc123",\n    "name": "John",\n    "email": "john@example.com"\n  }\n]',
    tags: ["Users"],
  },
  {
    method: "POST", path: "/api/users", description: "Create a new user",
    body: '{\n  "name": "John",\n  "email": "john@example.com"\n}',
    response: '{\n  "id": "abc123",\n  "name": "John",\n  "email": "john@example.com",\n  "createdAt": "2024-01-01T00:00:00Z"\n}',
    tags: ["Users"],
  },
  {
    method: "GET", path: "/api/users/:id", description: "Get user by ID",
    params: [{ name: "id", type: "string", required: true, description: "User ID" }],
    response: '{\n  "id": "abc123",\n  "name": "John",\n  "email": "john@example.com"\n}',
    tags: ["Users"],
  },
  {
    method: "DELETE", path: "/api/users/:id", description: "Delete user",
    params: [{ name: "id", type: "string", required: true, description: "User ID" }],
    response: '{ "deleted": true }',
    tags: ["Users"],
  },
  {
    method: "GET", path: "/api/analytics", description: "Get analytics data",
    params: [{ name: "from", type: "date", required: false, description: "Start date" }, { name: "to", type: "date", required: false, description: "End date" }],
    response: '{\n  "views": 1234,\n  "users": 567,\n  "revenue": 8901.23\n}',
    tags: ["Analytics"],
  },
];

const methodColors: Record<string, string> = {
  GET: "bg-green-500/20 text-green-400",
  POST: "bg-blue-500/20 text-blue-400",
  PUT: "bg-yellow-500/20 text-yellow-400",
  DELETE: "bg-red-500/20 text-red-400",
  PATCH: "bg-purple-500/20 text-purple-400",
};

export default function Home() {
  const [selected, setSelected] = useState<number | null>(null);
  const [filterTag, setFilterTag] = useState("All");
  const [search, setSearch] = useState("");

  const tags = ["All", ...new Set(ENDPOINTS.flatMap((e) => e.tags))];
  const filtered = ENDPOINTS.filter((e) => {
    if (filterTag !== "All" && !e.tags.includes(filterTag)) return false;
    if (search && !e.path.includes(search) && !e.description.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const ep = selected !== null ? ENDPOINTS[selected] : null;

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-2">📖 API Documentation</h1>
      <p className="text-gray-400 mb-6">Interactive API reference. Edit ENDPOINTS in the source to match your API.</p>

      <div className="flex gap-3 mb-6">
        <input placeholder="Search endpoints..." value={search} onChange={(e) => setSearch(e.target.value)} className="flex-1 bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-sm" />
        {tags.map((t) => (
          <button key={t} onClick={() => setFilterTag(t)} className={`px-3 py-2 rounded-lg text-sm ${filterTag === t ? "bg-blue-600" : "bg-gray-800"}`}>{t}</button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          {filtered.map((e, i) => {
            const origIdx = ENDPOINTS.indexOf(e);
            return (
              <div key={i} onClick={() => setSelected(origIdx)} className={`bg-gray-900 rounded-xl p-4 border cursor-pointer ${selected === origIdx ? "border-blue-500" : "border-gray-800 hover:border-gray-700"}`}>
                <div className="flex items-center gap-3">
                  <span className={`px-2 py-0.5 rounded text-xs font-mono font-bold ${methodColors[e.method]}`}>{e.method}</span>
                  <code className="text-sm font-mono">{e.path}</code>
                </div>
                <p className="text-sm text-gray-400 mt-1">{e.description}</p>
              </div>
            );
          })}
        </div>

        {ep && (
          <div className="bg-gray-900 rounded-xl p-6 border border-gray-800 sticky top-4">
            <div className="flex items-center gap-3 mb-4">
              <span className={`px-2 py-1 rounded text-sm font-mono font-bold ${methodColors[ep.method]}`}>{ep.method}</span>
              <code className="text-lg font-mono">{ep.path}</code>
            </div>
            <p className="text-gray-300 mb-4">{ep.description}</p>

            {ep.params && ep.params.length > 0 && (
              <div className="mb-4">
                <h3 className="text-sm font-semibold text-gray-400 mb-2">Parameters</h3>
                <div className="space-y-1">
                  {ep.params.map((p) => (
                    <div key={p.name} className="flex items-center gap-2 text-sm">
                      <code className="bg-gray-800 px-2 py-0.5 rounded">{p.name}</code>
                      <span className="text-gray-500">{p.type}</span>
                      {p.required && <span className="text-red-400 text-xs">required</span>}
                      <span className="text-gray-400">{p.description}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {ep.body && (
              <div className="mb-4">
                <h3 className="text-sm font-semibold text-gray-400 mb-2">Request Body</h3>
                <pre className="bg-gray-800 rounded-lg p-3 text-sm font-mono overflow-auto">{ep.body}</pre>
              </div>
            )}

            {ep.response && (
              <div>
                <h3 className="text-sm font-semibold text-gray-400 mb-2">Response</h3>
                <pre className="bg-gray-800 rounded-lg p-3 text-sm font-mono overflow-auto">{ep.response}</pre>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
