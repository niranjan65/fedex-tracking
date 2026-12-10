import React, { useEffect, useMemo, useRef, useState } from "react";
import heroBg from "./assets/tracking-hero.webp";
import fedexLogo from "./assets/fedex-logo.png";
import "./PublicTracking.css";
import SupportPhone, { useSupportPhones } from "./SupportPhone";

/* =========================================================
   ICONS
========================================================= */

const SearchIcon = ({ className = "w-5 h-5" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    className={className}
  >
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.35-4.35" />
  </svg>
);

const ArrowRightIcon = ({ className = "w-5 h-5" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </svg>
);

const LocationIcon = ({ className = "w-5 h-5" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    className={className}
  >
    <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
);

const CalendarIcon = ({ className = "w-5 h-5" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    className={className}
  >
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M16 3v4M8 3v4M3 10h18" />
  </svg>
);

const PackageIcon = ({ className = "w-6 h-6" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="m21 8-9 5-9-5" />
    <path d="M3 8l9-5 9 5v8l-9 5-9-5Z" />
    <path d="M12 13v8" />
  </svg>
);

const TruckIcon = ({ className = "w-6 h-6" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M3 6h11v10H3z" />
    <path d="M14 10h4l3 3v3h-7z" />
    <circle cx="7" cy="18" r="2" />
    <circle cx="18" cy="18" r="2" />
  </svg>
);

const PlaneIcon = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M10.5 3a1.5 1.5 0 0 1 3 0v6l8 5v2l-8-2v5l3 2v1l-4.5-1-4.5 1v-1l3-2v-5l-8 2v-2l8-5Z" />
  </svg>
);

const UserIcon = ({ className = "w-6 h-6" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    className={className}
  >
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c.7-4 3.3-6 8-6s7.3 2 8 6" />
  </svg>
);

const PhoneIcon = ({ className = "w-5 h-5" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.63a2 2 0 0 1-.45 2.11L8 9.73a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.85.29 1.73.5 2.63.62A2 2 0 0 1 22 16.92Z" />
  </svg>
);

const CheckIcon = ({ className = "w-6 h-6" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="m5 12 4 4L19 6" />
  </svg>
);

const CopyIcon = ({ className = "w-4 h-4" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    className={className}
  >
    <rect x="9" y="9" width="11" height="11" rx="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </svg>
);

const RefreshIcon = ({ className = "w-4 h-4" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M20 11a8.1 8.1 0 0 0-15.5-2M4 4v5h5" />
    <path d="M4 13a8.1 8.1 0 0 0 15.5 2M20 20v-5h-5" />
  </svg>
);

const AlertIcon = ({ className = "w-5 h-5" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    className={className}
  >
    <path d="M12 9v4" />
    <path d="M12 17h.01" />
    <path d="M10.3 3.7 2.7 17a2 2 0 0 0 1.7 3h15.2a2 2 0 0 0 1.7-3L13.7 3.7a2 2 0 0 0-3.4 0Z" />
  </svg>
);

/* =========================================================
   HELPERS
========================================================= */

const cleanValue = (value) => {
  if (
    value === null ||
    value === undefined ||
    value === "" ||
    value === "null"
  ) {
    return "-";
  }

  return value;
};

function formatDateTime(value) {
  if (!value) {
    return {
      date: "-",
      time: "",
    };
  }

  const normalized = String(value).includes("T")
    ? String(value)
    : String(value).replace(" ", "T");

  const date = new Date(normalized);

  if (Number.isNaN(date.getTime())) {
    return {
      date: value,
      time: "",
    };
  }

  return {
    date: date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }),

    time: date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    }),
  };
}

function formatDate(value) {
  if (!value) return "-";

  const date = new Date(String(value).includes("T") || String(value).includes(" ") ? String(value).replace(" ", "T") : `${value}T00:00:00`);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatLocation(location, country) {
  return [location, country].filter(Boolean).join(", ") || "-";
}

function getTimelineIcon(status = "", index = 0) {
  const normalized = String(status).toLowerCase();

  if (
    normalized.includes("deliver") ||
    normalized.includes("complete") ||
    normalized.includes("received")
  ) {
    return <CheckIcon className="h-5 w-5" />;
  }

  if (
    normalized.includes("transit") ||
    normalized.includes("out for") ||
    normalized.includes("vehicle")
  ) {
    return <TruckIcon className="h-5 w-5" />;
  }

  if (
    normalized.includes("flight") ||
    normalized.includes("airport") ||
    normalized.includes("arrived") ||
    normalized.includes("uplift")
  ) {
    return <PlaneIcon className="h-5 w-5" />;
  }

  if (
    normalized.includes("pick") ||
    normalized.includes("collect")
  ) {
    return <PackageIcon className="h-5 w-5" />;
  }

  if (normalized.includes("created")) return <CalendarIcon className="h-5 w-5" />;

  if (index === 0) {
    return <TruckIcon className="h-5 w-5" />;
  }

  return <PackageIcon className="h-5 w-5" />;
}

/* =========================================================
   STATUS
========================================================= */

function StatusBadge({ status }) {
  const value = status || "Tracking";

  const lower = value.toLowerCase();

  let classes =
    "bg-[#4D148C] text-white border-[#4D148C]";

  if (
    lower.includes("deliver") ||
    lower.includes("complete")
  ) {
    classes =
      "bg-emerald-500 text-white border-emerald-500";
  } else if (
    lower.includes("cancel") ||
    lower.includes("failed")
  ) {
    classes = "bg-red-500 text-white border-red-500";
  } else if (
    lower.includes("hold") ||
    lower.includes("pending") ||
    lower.includes("await")
  ) {
    classes =
      "bg-amber-500 text-white border-amber-500";
  }

  return (
    <span
      className={`pt-status-badge inline-flex items-center rounded-full border px-3 py-1 text-xs font-bold ${classes}`}
    >
      {value}
    </span>
  );
}

/* =========================================================
   DETAIL ROW
========================================================= */

function DetailRow({ label, value, children }) {
  return (
    <div className="pt-detail-row">
      <span className="pt-detail-label">
        {label}
      </span>

      <div className="pt-detail-value">
        {children || cleanValue(value)}
      </div>
    </div>
  );
}

/* =========================================================
   DESKTOP TRACKING ROW
========================================================= */

function TrackingStatusIcon({ src, className, children }) {
  const [failedSrc, setFailedSrc] = useState(null);
  const showImage = Boolean(src) && failedSrc !== src;

  return (
    <span className={`${className}${showImage ? " pt-api-icon" : ""}`} aria-hidden="true">
      {showImage ? (
        <img src={src} alt="" className="pt-status-image" onError={() => setFailedSrc(src)} />
      ) : children}
    </span>
  );
}

function TimelineRow({ item, index, total }) {
  const { date, time } = formatDateTime(item.timestamp);
  const confirmed = /booking confirmed|delivered|completed/i.test(item.status || "");
  return (
    <li className={`pt-event ${index === 0 ? "is-latest" : ""} ${confirmed ? "is-confirmed" : ""} ${index === total - 1 ? "is-last" : ""}`}>
      <TrackingStatusIcon src={item.icon} className="pt-event-marker">{confirmed ? <CheckIcon /> : getTimelineIcon(item.status, index)}</TrackingStatusIcon>
      <div className="pt-event-content">
        <div className="pt-event-description"><h3>{cleanValue(item.status)}</h3>{item.customer_status && <p>{item.customer_status}</p>}</div>
        <div className="pt-event-meta"><p>{date}{time && <> &nbsp;{time}</>}</p>{item.driver_name && <p>Driver: &nbsp;{item.driver_name}</p>}{item.vehicle_name && <p>Vehicle: &nbsp;{item.vehicle_name}</p>}{item.reschedule_date && <p>Rescheduled: {formatDate(item.reschedule_date)}</p>}{item.reschedule_time && <p>{item.reschedule_time}</p>}{item.reschedule_remarks && <p>{item.reschedule_remarks}</p>}</div>
      </div>
    </li>
  );
}

function HistoryViewIcon({ view }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {view === "grid" ? <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></> : <><path d="M9 5h12M9 12h12M9 19h12" /><circle cx="4" cy="5" r="1" /><circle cx="4" cy="12" r="1" /><circle cx="4" cy="19" r="1" /></>}
    </svg>
  );
}

function getGridEventStyle(status) {
  const value = String(status || "").toLowerCase();
  if (/cancel|fail|exception|delay|hold/.test(value)) return { tone: "rose", Icon: AlertIcon };
  if (/delivered|completed|booking confirmed|received/.test(value)) return { tone: "green", Icon: CheckIcon };
  if (/document|verified|clearance|security/.test(value)) return { tone: "teal", Icon: CheckIcon };
  if (/out for delivery|transit|vehicle|assign.*driver|assign.*delivery/.test(value)) return { tone: "purple", Icon: TruckIcon };
  if (/flight|airport|uplift|arrived/.test(value)) return { tone: "blue", Icon: PlaneIcon };
  if (/pick|collect|depart|facility/.test(value)) return { tone: "orange", Icon: PackageIcon };
  if (/created|book|schedule|pending/.test(value)) return { tone: "indigo", Icon: CalendarIcon };
  return { tone: "purple", Icon: PackageIcon };
}

function GridTimeline({ items }) {
  const scrollRef = useRef(null);
  const [scrollState, setScrollState] = useState({ previous: false, next: false });

  useEffect(() => {
    const viewport = scrollRef.current;
    const update = () => {
      const previous = viewport.scrollLeft > 2;
      const next = viewport.scrollLeft + viewport.clientWidth < viewport.scrollWidth - 2;
      setScrollState(current => current.previous === previous && current.next === next ? current : { previous, next });
    };
    update();
    viewport.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(viewport);
    return () => {
      viewport.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, [items]);

  const scroll = direction => {
    const viewport = scrollRef.current;
    const card = viewport.querySelector(".pt-grid-event");
    const distance = card ? card.getBoundingClientRect().width : viewport.clientWidth;
    viewport.scrollBy({ left: direction * distance, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  return (
    <div className="pt-grid-view">
      <div className="pt-grid-scroll" ref={scrollRef} role="region" aria-label="Shipment status timeline, scroll horizontally for more updates" tabIndex={0}>
        <ol className="pt-grid-timeline">
          {items.map((item, index) => {
            const { tone, Icon } = getGridEventStyle(item.status);
            return (
              <li key={item.name || `${item.timestamp}-${index}`} className={`pt-grid-event pt-tone-${tone}`}>
                <TrackingStatusIcon src={item.icon} className="pt-grid-icon"><Icon /></TrackingStatusIcon>
                <h3>{cleanValue(item.status)}</h3>
              </li>
            );
          })}
        </ol>
      </div>
      {(scrollState.previous || scrollState.next) && <div className="pt-grid-footer">
        <div className="pt-grid-navigation" role="group" aria-label="Scroll tracking history">
          <button type="button" onClick={() => scroll(-1)} disabled={!scrollState.previous} aria-label="Scroll to newer updates"><ArrowRightIcon /></button>
          <button type="button" onClick={() => scroll(1)} disabled={!scrollState.next} aria-label="Scroll to older updates"><ArrowRightIcon /></button>
        </div>
      </div>}
    </div>
  );
}

/* =========================================================
   MAIN PAGE
========================================================= */

export default function PublicTrackingPage() {

  const queryParams = useMemo(
    () => new URLSearchParams(window.location.search),
    []
  );

  const initialTrackingNumber =
    queryParams.get("consignment_id") ||
    queryParams.get("tracking_number") ||
    "";

  const [searchValue, setSearchValue] = useState(
    initialTrackingNumber
  );

  const [trackingData, setTrackingData] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [copied, setCopied] = useState(false);
  const [historyView, setHistoryView] = useState("list");


  const supportPhones = useSupportPhones();

  /* =====================================================
     FETCH
  ===================================================== */

  const loadTracking = async (trackingNumber) => {
    const value = trackingNumber?.trim();

    if (!value) {
      setTrackingData(null);
      setError(
        "Please enter your Consignment Note or tracking number."
      );
      return;
    }

    setLoading(true);
    setError("");

    try {
      const endpoint =
        `/api/method/operations.api.public_tracking.get_public_tracking` +
        `?consignment_id=${encodeURIComponent(value)}`;

      const response = await fetch(endpoint, {
        method: "GET",
        credentials: "omit",
        headers: {
          Accept: "application/json",
        },
      });

      const json = await response.json();

      if (!response.ok) {
        throw new Error(
          json?.message?.message ||
            json?.exception ||
            "Unable to retrieve shipment information."
        );
      }

      const result = json?.message;

      if (!result?.success) {
        throw new Error(
          result?.message ||
            "No shipment was found for this tracking number."
        );
      }

      setTrackingData(result.data);

      const url = new URL(window.location.href);

      url.searchParams.set(
        "consignment_id",
        result.data?.shipment?.tracking_number ||
          result.data?.shipment?.consignment_id ||
          value
      );

      window.history.replaceState(
        {},
        "",
        `${url.pathname}${url.search}`
      );
    } catch (err) {
      console.error("Public tracking error:", err);

      setTrackingData(null);

      setError(
        err?.message ||
          "Unable to retrieve tracking information."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialTrackingNumber) {
      loadTracking(initialTrackingNumber);
    }
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    loadTracking(searchValue);
  };

  /* =====================================================
     DATA
  ===================================================== */

  const shipment = trackingData?.shipment || {};

  const tracking = trackingData?.tracking || [];

  const driverInfo = trackingData?.driver || null;

  const reschedule = trackingData?.reschedule || null;

  const latestTracking = tracking[0] || {};

  const currentStatus =
    shipment.current_status ||
    latestTracking.customer_status ||
    latestTracking.status ||
    "Shipment Created";

  const publicTrackingNumber =
    shipment.tracking_number ||
    shipment.consignment_id ||
    searchValue;

  const shipmentMessage =
    latestTracking.customer_status ||
    "Your shipment tracking information is available below.";

  /* =====================================================
     COPY
  ===================================================== */

  const handleCopy = async (number = publicTrackingNumber) => {
    try {
      await navigator.clipboard.writeText(number);

      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 1500);
    } catch (error) {
      console.error("Unable to copy", error);
    }
  };

  return (
    <div className="public-tracking">
      <header className="pt-header">
        <div className="pt-header-inner">
          <a href="/" aria-label="FedEx home" className="pt-logo"><img src={fedexLogo} alt="FedEx" /></a>
          
          <SupportPhone phones={supportPhones} className="pt-header-phone" icon={<PhoneIcon />} />
        </div>
      </header>

      <section className="pt-hero" aria-labelledby="tracking-title" style={{ backgroundImage: `url(${heroBg})` }}>
        <div className="pt-hero-inner">
          <div className="pt-intro">
            <p className="pt-eyebrow">Real Time Tracking</p>
            <h1 id="tracking-title">Track Your Consignment</h1>
            <p className="pt-description">Enter your consignment number to get the latest<br className="pt-desktop-break" /> shipment status and delivery updates.</p>
          </div>
          <div className="pt-search-wrap">
            <form onSubmit={handleSubmit} className="pt-search" role="search">
              <SearchIcon />
              <input aria-label="Consignment or tracking number" value={searchValue} onChange={(event) => setSearchValue(event.target.value)} placeholder="Enter tracking number" autoComplete="off" />
              <button type="submit" disabled={loading}>{loading ? "Tracking…" : "Track"}<ArrowRightIcon /></button>
            </form>
            
          </div>
        </div>
      </section>

      <main className="pt-main" aria-busy={loading}>
        {loading && <section className="pt-state" role="status"><span className="pt-spinner" /><h2>Retrieving shipment information…</h2></section>}
        {error && !loading && <section className="pt-state pt-error" role="alert"><AlertIcon /><h2>Unable to find shipment</h2><p>{error}</p></section>}
        {!trackingData && !loading && !error && <section className="pt-state"><span className="pt-summary-icon"><PackageIcon /></span><h2>Track your shipment</h2><p>Enter your tracking number above to see the latest movement of your consignment.</p></section>}

        {trackingData && !loading && <div className="pt-results">
          <section className="pt-journey" aria-label="Shipment progress">
            <div className="pt-summary">
              <div className="pt-shipment-heading">
                <span className="pt-summary-icon"><PackageIcon /></span>
                <div className="pt-shipment-title">
                  <h2>{publicTrackingNumber}</h2>
                  <p className="pt-status-text">{currentStatus}</p>
                  <p className="pt-estimate">{shipment.estimated_delivery || shipment.estimated_delivery_date ? `Estimated delivery on ${formatDate(shipment.estimated_delivery || shipment.estimated_delivery_date)}` : shipmentMessage}</p>
                </div>
              </div>
              <div className="pt-route">
                <div><span>Origin</span><strong>{cleanValue(shipment.origin)}</strong><p>{cleanValue(shipment.origin_country)}</p></div>
                <ArrowRightIcon />
                <div><span>Destination</span><strong>{cleanValue(shipment.destination)}</strong><p>{cleanValue(shipment.destination_country)}</p></div>
              </div>
            </div>

            <section className="pt-history" aria-labelledby="history-title">
              <div className="pt-history-heading">
                <h2 id="history-title">Tracking History</h2>
                <div className="pt-history-actions">
                  <span className="pt-update-count">{tracking.length} {tracking.length === 1 ? "Update" : "Updates"}</span>
                  <div className="pt-view-toggle" role="group" aria-label="Tracking history view">
                    {["list", "grid"].map(view => <button key={view} type="button" aria-pressed={historyView === view} aria-controls="tracking-history-content" onClick={() => setHistoryView(view)}><HistoryViewIcon view={view} /><span>{view === "list" ? "List" : "Grid"}</span></button>)}
                  </div>
                </div>
              </div>
              <div id="tracking-history-content">
                {tracking.length ? historyView === "grid" ? <GridTimeline items={tracking} /> : <ol className="pt-timeline">{tracking.map((item, index) => <TimelineRow key={item.name || `${item.timestamp}-${index}`} item={item} index={index} total={tracking.length} />)}</ol> : <p className="pt-no-history">Tracking history is not available yet.</p>}
              </div>
            </section>
          </section>

          <aside className="pt-sidebar">
            <section className="pt-card" id="shipment-details">
              <div className="pt-card-heading"><span><PackageIcon /></span><h2>Shipment Details</h2></div>
              <DetailRow label="Consignment No."><span className="pt-copy-value">{cleanValue(shipment.consignment_id || publicTrackingNumber)}<button type="button" onClick={() => handleCopy(shipment.consignment_id || publicTrackingNumber)} aria-label={copied ? "Tracking number copied" : "Copy consignment number"} title={copied ? "Copied!" : "Copy consignment number"}>{copied ? <CheckIcon /> : <CopyIcon />}</button></span></DetailRow>
              {shipment.tracking_number && shipment.tracking_number !== shipment.consignment_id && <DetailRow label="Tracking Number" value={shipment.tracking_number} />}
              <DetailRow label="Service Type" value={shipment.service_type} />
              <DetailRow label="Origin" value={formatLocation(shipment.origin, shipment.origin_country)} />
              <DetailRow label="Destination" value={formatLocation(shipment.destination, shipment.destination_country)} />
              <DetailRow label="Package Count" value={shipment.package_count} />
              <DetailRow label="Total Weight" value={shipment.total_weight != null ? `${Number(shipment.total_weight).toFixed(1)} ${shipment.weight_uom || "KG"}` : "-"} />
              <DetailRow label="Estimated Delivery" value={shipment.estimated_delivery || shipment.estimated_delivery_date ? formatDate(shipment.estimated_delivery || shipment.estimated_delivery_date) : "Not available"} />
              <DetailRow label="Current Status"><StatusBadge status={currentStatus} /></DetailRow>
            </section>

            {driverInfo && (driverInfo.driver_name || driverInfo.vehicle_name) && <section className="pt-card pt-driver">
              <div className="pt-card-heading"><span><UserIcon /></span><h2>Driver Information</h2></div>
              <DetailRow label="Driver" value={driverInfo.driver_name} />
              <DetailRow label="Vehicle" value={driverInfo.vehicle_name} />
            </section>}

            {reschedule && <section className="pt-card pt-reschedule">
              <div className="pt-card-heading"><span><CalendarIcon /></span><h2>Delivery Rescheduled</h2></div>
              <DetailRow label="New Date" value={formatDate(reschedule.date)} />
              <DetailRow label="New Time" value={reschedule.time} />
              {reschedule.remarks && <p className="pt-remarks">{reschedule.remarks}</p>}
            </section>}

            <section className="pt-card pt-help" id="contact">
              <div className="pt-card-heading"><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 13v-2a8 8 0 0 1 16 0v2M20 17v1a3 3 0 0 1-3 3h-3" /><rect x="2" y="11" width="4" height="8" rx="2" fill="currentColor" /><rect x="18" y="11" width="4" height="8" rx="2" fill="currentColor" /></svg></span><h2>Need Help?</h2></div>
              <div className="pt-help-body"><p>Our support team is here to assist you.</p>
              <SupportPhone phones={supportPhones} className="pt-support-phone" icon={<PhoneIcon />} />
                </div>
            </section>
            <span className="pt-sr-only" role="status">{copied ? "Consignment number copied to clipboard" : ""}</span>
          </aside>
        </div>}
      </main>
    </div>
  );
}
