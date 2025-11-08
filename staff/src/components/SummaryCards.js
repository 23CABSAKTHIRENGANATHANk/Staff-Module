import React from 'react';
import './summary.css';

const Card = ({title,value}) => (
  <div className="summary-card">
    <div className="summary-title">{title}</div>
    <div className="summary-value">{value}</div>
  </div>
);

const SummaryCards = ({data={}}) => (
  <div className="summary-grid">
    <Card title="Active Transfers" value={data.transfers || 0} />
    <Card title="Pending Approvals" value={data.approvals || 0} />
    <Card title="Available Aircraft" value={data.aircraft || 0} />
    <Card title="Critical Patients" value={data.critical || 0} />
  </div>
);

export default SummaryCards;
