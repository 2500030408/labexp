import React from "react";

export function ServiceCard({ name, status, uptime, users }) {
  return (
    <div className="card">
      <h2>{name}</h2>
      <p>Status: {status}</p>
      <p>Uptime: {uptime}</p>
      <p>Active Users: {users}</p>
    </div>
  );
}
