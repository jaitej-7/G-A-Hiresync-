import PolicyPage from "../components/layout/PolicyPage";
const CancellationPolicyPage = () => <PolicyPage
  badge="Legal"
  title="Cancellation Policy"
  effectiveDate="Effective Date: March 13, 2026"
  description="This Cancellation Policy explains how you can manage or cancel your G A Hiresync subscription and what to expect regarding refunds."
  sections={[
    {
      heading: "Subscription Cancellation",
      content: "You may cancel your G A Hiresync subscription at any time through your account settings or by contacting our support team.",
      bullets: [
        "Cancellations will take effect at the end of your current billing cycle.",
        "You will continue to have access to the platform until the billing cycle ends.",
        "No partial refunds will be provided for unused time in the current cycle."
      ]
    },
    {
      heading: "Refunds",
      content: "All subscription fees are non-refundable unless otherwise required by law or explicitly stated in your enterprise agreement."
    },
    {
      heading: "Data Retention After Cancellation",
      content: "Upon cancellation, your data will be retained for a grace period of 30 days before being permanently deleted from our active servers, subject to our Privacy Policy."
    },
    {
      heading: "Changes to Plans",
      content: "Downgrading your plan may result in the loss of features or capacity. G A Hiresync is not liable for any such loss."
    },
    {
      heading: "Contact Us",
      content: "If you need assistance with canceling your subscription, please contact us."
    }
  ]}
/>;
export default CancellationPolicyPage;
