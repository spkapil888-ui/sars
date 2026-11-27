"use client";

import { useState } from "react";
import {
  PhoneCall,
  Mail,
  MessageSquare,
  Database,
  CheckCircle2,
  ShieldCheck,
  BarChart3,
  Clock,
  Users,
  Activity,
  ArrowRight,
  TrendingUp,
  Headphones
} from "lucide-react";

interface ChannelInfo {
  id: string;
  name: string;
  icon: typeof PhoneCall;
  tag: string;
  metric: string;
  metricLabel: string;
  highlight: string;
}

const channelsData: ChannelInfo[] = [
  {
    id: "voice",
    name: "Voice Calling",
    icon: PhoneCall,
    tag: "Inbound & Outbound",
    metric: "100+ Calls/Day",
    metricLabel: "Per dedicated agent",
    highlight: "Custom call scripts, CRM lead status updating, appointment confirmation & customer query resolution.",
  },
  {
    id: "email",
    name: "Email Support",
    icon: Mail,
    tag: "Ticketing & Inbox",
    metric: "< 15 Mins",
    metricLabel: "First response SLA",
    highlight: "Structured query categorization, response templates, order issue follow-ups and escalation handoffs.",
  },
  {
    id: "chat",
    name: "Live Chat",
    icon: MessageSquare,
    tag: "Real-time & WhatsApp",
    metric: "< 45 Secs",
    metricLabel: "Pickup response time",
    highlight: "Fast query handling on web and WhatsApp, instant lead capture, complaint triage and cart support.",
  },
  {
    id: "crm",
    name: "CRM & Pipeline",
    icon: Database,
    tag: "HubSpot / Zoho / Custom",
    metric: "100% Synced",
    metricLabel: "Data accuracy audit",
    highlight: "Real-time contact notes, deal pipeline updates, lead status tagging and clean database hygiene.",
  },
];

const liveFeedItems = [
  {
    id: 1,
    time: "Just now",
    channel: "Voice Squad",
    channelColor: "#f57e20",
    event: "Outbound Lead Call: Client qualification completed; demo booked in calendar.",
    badge: "Qualified Lead",
  },
  {
    id: 2,
    time: "2m ago",
    channel: "Email Helpdesk",
    channelColor: "#3b82f6",
    event: "Tier-1 inquiry resolved in 8 mins; customer satisfaction score 5/5.",
    badge: "SLA Met",
  },
  {
    id: 3,
    time: "5m ago",
    channel: "QA Audit",
    channelColor: "#10b981",
    event: "10 random calls audited by QA Supervisor; 100% adherence to SOP script.",
    badge: "100% QA Score",
  },
  {
    id: 4,
    time: "8m ago",
    channel: "CRM Automation",
    channelColor: "#8b5cf6",
    event: "34 verified leads updated with call notes and dispatched to sales team.",
    badge: "Synced to CRM",
  },
];

export function SarsOperationsDesk() {
  const [selectedChannel, setSelectedChannel] = useState<string>("voice");

  const currentChannel = channelsData.find((c) => c.id === selectedChannel) || channelsData[0];

  return (
    <div className="sars-operations-desk-container" id="bpo-operations-desk" aria-label="SARS Operations Command Desk">
      {/* Top Header Card */}
      <div className="sars-operations-desk-header">
        <div className="sars-operations-desk-title-group">
          <div className="sars-operations-desk-badge-live">
            <span className="sars-bpo-live-pulse" />
            <span>Live Process View &bull; Active 24/7 Shift</span>
          </div>
          <h3 className="sars-operations-desk-title">SARS Operations Desk</h3>
          <p className="sars-operations-desk-subtitle">
            One unified delivery command center managing customer conversations, lead qualification, QA monitoring, and daily reporting.
          </p>
        </div>

        <div className="sars-operations-desk-kpi-pill">
          <Activity size={18} className="sars-operations-kpi-icon" />
          <div>
            <strong>99.4% SLA Adherence</strong>
            <span>Continuous QA Oversight</span>
          </div>
        </div>
      </div>

      {/* Main Interactive Grid */}
      <div className="sars-operations-desk-grid">
        {/* Left Column: Channels & Live Focus */}
        <div className="sars-operations-desk-left">
          <div className="sars-operations-desk-channel-tabs" role="tablist" aria-label="Omnichannel selection">
            {channelsData.map((channel) => {
              const Icon = channel.icon;
              const isActive = channel.id === selectedChannel;
              return (
                <button
                  key={channel.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`sars-operations-desk-channel-btn ${isActive ? "is-active" : ""}`}
                  onClick={() => setSelectedChannel(channel.id)}
                >
                  <span className="sars-operations-channel-icon-wrap">
                    <Icon size={16} />
                  </span>
                  <div className="sars-operations-channel-text">
                    <strong>{channel.name}</strong>
                    <span>{channel.tag}</span>
                  </div>
                  {isActive && <span className="sars-operations-channel-active-indicator" />}
                </button>
              );
            })}
          </div>

          {/* Active Channel Spotlight Card */}
          <div className="sars-operations-channel-spotlight">
            <div className="sars-operations-spotlight-top">
              <span className="sars-operations-spotlight-tag">Active Workflow: {currentChannel.name}</span>
              <span className="sars-operations-spotlight-metric">
                <strong>{currentChannel.metric}</strong>
                <small>{currentChannel.metricLabel}</small>
              </span>
            </div>
            <p className="sars-operations-spotlight-desc">{currentChannel.highlight}</p>
          </div>

          {/* Dedicated Squad Callout */}
          <div className="sars-operations-squad-callout">
            <CheckCircle2 size={18} className="sars-operations-check-icon" />
            <div>
              <strong>Dedicated Lead Qualification &amp; Support Squad</strong>
              <p>Exclusive agents trained specifically on your brand rules, products, escalation workflows and CRM systems.</p>
            </div>
          </div>
        </div>

        {/* Right Column: Three Pillars & Escalation Framework */}
        <div className="sars-operations-desk-right">
          {/* Metrics Trio */}
          <div className="sars-operations-metrics-trio">
            <div className="sars-operations-metric-card">
              <div className="sars-operations-metric-header">
                <ShieldCheck size={16} className="text-orange-500" />
                <span>QA Quality</span>
              </div>
              <strong className="sars-operations-metric-value">Monitored</strong>
              <p className="sars-operations-metric-sub">Daily scorecard audits &amp; coaching loops</p>
            </div>

            <div className="sars-operations-metric-card">
              <div className="sars-operations-metric-header">
                <Clock size={16} className="text-orange-500" />
                <span>SLA Target</span>
              </div>
              <strong className="sars-operations-metric-value">Tracked</strong>
              <p className="sars-operations-metric-sub">&lt; 15 min resolution &amp; instant pickups</p>
            </div>

            <div className="sars-operations-metric-card">
              <div className="sars-operations-metric-header">
                <BarChart3 size={16} className="text-orange-500" />
                <span>KPI Reports</span>
              </div>
              <strong className="sars-operations-metric-value">Scheduled</strong>
              <p className="sars-operations-metric-sub">Daily shift summaries &amp; weekly analysis</p>
            </div>
          </div>

          {/* Escalation Hierarchy Flow */}
          <div className="sars-operations-escalation-card">
            <span className="sars-operations-escalation-label">Structured Escalation Hierarchy</span>
            <div className="sars-operations-escalation-steps">
              <div className="sars-operations-escalation-step">
                <span className="sars-escalation-num">01</span>
                <div>
                  <strong>Agent / Exec</strong>
                  <span>L1 Intake &amp; Script</span>
                </div>
              </div>
              <span className="sars-escalation-arrow" aria-hidden="true">&rarr;</span>
              <div className="sars-operations-escalation-step">
                <span className="sars-escalation-num">02</span>
                <div>
                  <strong>Team Lead</strong>
                  <span>L2 Review &amp; QA</span>
                </div>
              </div>
              <span className="sars-escalation-arrow" aria-hidden="true">&rarr;</span>
              <div className="sars-operations-escalation-step">
                <span className="sars-escalation-num">03</span>
                <div>
                  <strong>Supervisor</strong>
                  <span>L3 Ops Oversight</span>
                </div>
              </div>
            </div>
          </div>

          {/* Live Activity Feed Simulator */}
          <div className="sars-operations-live-feed">
            <div className="sars-operations-feed-header">
              <span className="sars-operations-feed-dot" />
              <span>Real-Time Operational Event Feed</span>
            </div>
            <div className="sars-operations-feed-list">
              {liveFeedItems.map((item) => (
                <div key={item.id} className="sars-operations-feed-item">
                  <div className="sars-operations-feed-item-top">
                    <span className="sars-operations-feed-channel" style={{ color: item.channelColor }}>
                      {item.channel}
                    </span>
                    <span className="sars-operations-feed-badge">{item.badge}</span>
                    <span className="sars-operations-feed-time">{item.time}</span>
                  </div>
                  <p className="sars-operations-feed-text">{item.event}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Desk Bottom Action Bar */}
      <div className="sars-operations-desk-footer">
        <div className="sars-operations-desk-footer-left">
          <Users size={16} />
          <span>Ready to deploy a dedicated squad for your customer support or sales pipeline?</span>
        </div>
        <a
          href="#bpo-requirement"
          className="sars-bpo-button sars-bpo-button--primary sars-operations-cta-btn"
          data-bpo-track="operations_desk_cta"
        >
          Setup Your Operations Desk
          <span aria-hidden="true">&rarr;</span>
        </a>
      </div>
    </div>
  );
}
