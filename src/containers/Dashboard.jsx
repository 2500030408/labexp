import React from "react";
import TopHeader from "../components/TopHeader";
import { ServiceCard } from "../components/ServiceCard";
import { services } from "../services/serviceData";

function Dashboard() {
  return (
    <div>
      <TopHeader title="Service Monitoring Dashboard" />

      {services.map(service => (
        <ServiceCard
          key={service.id}
          name={service.name}
          status={service.status}
          uptime={service.uptime}
          users={service.users}
        />
      ))}
    </div>
  );
}

export default Dashboard;
