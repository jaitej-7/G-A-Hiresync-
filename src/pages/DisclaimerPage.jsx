import PolicyPage from "../components/layout/PolicyPage";
const DisclaimerPage = () => <PolicyPage
  badge="Legal"
  title="Disclaimer"
  effectiveDate="Effective Date: March 13, 2026"
  description="The information provided by G A Hiresync is for general informational purposes only. Please read this disclaimer carefully before using our platform."
  sections={[
    {
      heading: "No Guarantees of Employment or Hiring Success",
      content: "While G A Hiresync provides advanced tools to assist with the recruitment process, we do not guarantee that candidates will secure employment or that employers will find suitable candidates."
    },
    {
      heading: "AI-Powered Recommendations",
      content: "Our platform utilizes artificial intelligence to provide candidate matching and insights. These recommendations are based on algorithms and available data, and should not be the sole basis for hiring decisions."
    },
    {
      heading: "Third-Party Links",
      content: "Our platform may contain links to third-party websites or services. We do not endorse and are not responsible for the content, privacy policies, or practices of any third-party sites."
    },
    {
      heading: "Accuracy of Information",
      content: "We strive to keep the information on our platform accurate and up-to-date. However, we make no representations or warranties of any kind regarding the completeness, accuracy, or reliability of the information provided."
    },
    {
      heading: "Contact Us",
      content: "If you have any questions or concerns regarding this disclaimer, please contact us."
    }
  ]}
/>;
export default DisclaimerPage;
