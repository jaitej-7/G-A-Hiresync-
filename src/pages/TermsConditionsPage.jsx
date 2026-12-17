import PolicyPage from "../components/layout/PolicyPage";
const TermsConditionsPage = () => <PolicyPage
  badge="Legal"
  title="Terms & Conditions"
  effectiveDate="Effective Date: March 13, 2026"
  description="These Terms and Conditions govern your use of G A Hiresync's platform and services. By accessing or using our website, you agree to be bound by these terms."
  sections={[
    {
      heading: "Use of Our Services",
      content: "You must use our platform in compliance with all applicable laws and regulations.",
      bullets: [
        "You may not use our services for any illegal or unauthorized purpose.",
        "You are responsible for safeguarding your account credentials.",
        "You must not interfere with or disrupt the security or performance of our platform."
      ]
    },
    {
      heading: "User Content",
      content: "You retain ownership of any content you submit to the platform. By submitting content, you grant G A Hiresync a license to use, store, and process it as necessary to provide our services."
    },
    {
      heading: "Intellectual Property",
      content: "All materials, software, algorithms, and designs on the platform are the intellectual property of G A Hiresync or its licensors. You may not copy, modify, or distribute these assets without permission."
    },
    {
      heading: "Termination",
      content: "We reserve the right to suspend or terminate your access to the platform at any time if you violate these terms."
    },
    {
      heading: "Limitation of Liability",
      content: 'G A Hiresync is provided "as is" without any warranties. We are not liable for any indirect, incidental, or consequential damages arising from your use of the platform.'
    },
    {
      heading: "Contact Us",
      content: "If you have any questions about these Terms, please reach out to us at the email provided below."
    }
  ]}
/>;
export default TermsConditionsPage;
