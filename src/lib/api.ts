const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3001/api";

export interface Language {
  id: string;
  name: string;
  code: string;
}

export interface Voice {
  id: string;
  name: string;
  tag: string;
  language: string;
}

export interface Prompt {
  id: string;
  name: string;
  description: string;
}

export interface Model {
  id: string;
  name: string;
  description: string;
}
export interface Agent extends AgentPayload {
  id: string;
}
export interface AgentPayload {
  name: string;
  description: string;
  callType: string;
  language: string;
  voice: string;
  prompt: string;
  model: string;
  latency: number;
  speed: number;
  callScript: string;
  serviceDescription: string;
  attachments: string[];
  tools: {
    allowHangUp: boolean;
    allowCallback: boolean;
    liveTransfer: boolean;
  };
}



export interface TestCallPayload {
  firstName: string;
  lastName: string;
  gender: string;
  phoneNumber: string;
}

export interface TestCallResponse {
  success: boolean;
  callId: string;
  agentId: string;
  status: string;
}
async function fetchApi<T>(path: string, options: RequestInit = {}): Promise<T> {
  const url = `${BASE_URL}${path.startsWith('/') ? '' : '/'}${path}`;

  const res = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  if (!res.ok) {
    let message = `HTTP ${res.status}`;
    try {
      const err = await res.json();
      message = err.message || message;
    } catch {}
    throw new Error(message);
  }

  return res.json();
}



// Reference Data
export const getLanguages = () => fetchApi<Language[]>("/languages");
export const getVoices    = () => fetchApi<Voice[]>("/voices");
export const getPrompts   = () => fetchApi<Prompt[]>("/prompts");
export const getModels    = () => fetchApi<Model[]>("/models");

// Agent
export async function createAgent(data: AgentPayload) {
  return fetchApi<Agent>("/agents", { method: "POST", body: JSON.stringify(data) });
}

export async function updateAgent(id: string, data: AgentPayload) {
  return fetchApi<Agent>(`/agents/${id}`, { method: "PUT", body: JSON.stringify(data) });
}

// File Upload
export async function getSignedUploadUrl() {
  return fetchApi<{ key: string; signedUrl: string }>("/attachments/upload-url", { method: "POST" });
}

export async function registerAttachment(data: {
  key: string;
  fileName: string;
  fileSize: number;
  mimeType: string;
}) {
  return fetchApi<{ id: string }>("/attachments", { method: "POST", body: JSON.stringify(data) });
}



// Test Call
export async function initiateTestCall(agentId: string, data: TestCallPayload) {
  return fetchApi<TestCallResponse>(`/agents/${agentId}/test-call`, {
    method: "POST",
    body: JSON.stringify(data),
  });
}