import { site } from "@/content/site";

/** Shows the email so it only ever wraps before the "@", never mid-word. */
export function EmailText() {
  const [user, domain] = site.email.split("@");
  return (
    <>
      <span className="inline-block">{user}</span>
      <wbr />
      <span className="inline-block">@{domain}</span>
    </>
  );
}
