import { useEffect, useState } from "react";

function ConsentModal({ onConsent }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("userConsent");
    if (!consent) {
      setVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("userConsent", "accepted");
    setVisible(false);
    onConsent(true);
  };

  const handleDecline = () => {
    localStorage.setItem("userConsent", "declined");
    setVisible(false);
    onConsent(false);
  };

  if (!visible) return null;

  return (
    <div
      className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-75 d-flex justify-content-center align-items-center"
      role="dialog"
      aria-modal="true"
      style={{zIndex: "10000"}}
    >
      <div className="bg-white p-4 rounded shadow w-75 max-w-500 text-dark">
        <h5 className="mb-3">We Respect Your Privacy</h5>
        <p>
          This app may request access to your location and use text-to-speech
          features to enhance your experience. Do you agree?
        </p>

        <div className="d-flex justify-content-end">
          <button className="btn btn-outline-secondary me-2" onClick={handleDecline}>
            Decline
          </button>
          <button className="btn btn-primary" onClick={handleAccept}>
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConsentModal;
