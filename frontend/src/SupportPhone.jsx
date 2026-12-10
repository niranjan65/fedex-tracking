import React from "react";
import { useFrappeGetCall } from "frappe-react-sdk";

const METHOD = "operations.api.public_tracking.get_support_phone";

/* Reads App Configuration > default_phone */
export function useSupportPhones() {
  const { data, error } = useFrappeGetCall(METHOD, undefined, "support-phone", {
    revalidateOnFocus: false,
  });

  if (error) console.error("Unable to load support phone:", error);

  // Also handles several numbers in the field, separated by "/", "," or a new line
  return String(data?.message || "")
    .split(/[/,\n]/)
    .map((phone) => phone.trim())
    .filter(Boolean);
}

export default function SupportPhone({ phones, className, icon }) {
  if (!phones.length) return null;

  return (
    <div className={className}>
      {icon}
      {phones.map((phone, index) => (
        <React.Fragment key={`${phone}-${index}`}>
          {index > 0 && <span>/</span>}
          <a href={`tel:${phone.replace(/[^\d+]/g, "")}`}>{phone}</a>
        </React.Fragment>
      ))}
    </div>
  );
}