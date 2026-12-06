import { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import "./ApplicationForm.css";

function ApplicationForm() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const opportunity = searchParams.get("opportunity") || "";
  const opportunityId = searchParams.get("id") || "";

  const [reason, setReason] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    const token = localStorage.getItem("access");

    if (!token) {
      await Swal.fire({
        icon: "warning",
        title: "Please log in",
        text: "You need to log in before submitting an application.",
        confirmButtonColor: "#e91e63",
      });

      navigate("/login", {
        state: { from: window.location.pathname + window.location.search },
      });
      return;
    }

    if (!opportunityId) {
      Swal.fire({
        icon: "error",
        title: "Opportunity not selected",
        text: "Please return to the opportunities page and select an opportunity again.",
        confirmButtonColor: "#e91e63",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch("http://localhost:8000/api/applications/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          opportunity_id: opportunityId,
          reason: reason.trim(),
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setReason("");

        await Swal.fire({
          icon: "success",
          title: "Application Submitted!",
          text: `Your application for ${opportunity} has been received.`,
          confirmButtonText: "Back to Opportunities",
          confirmButtonColor: "#e91e63",
          allowOutsideClick: false,
          allowEscapeKey: false,
        });

        navigate("/opportunities");
      } else {
        Swal.fire({
          icon: "error",
          title: "Oops!",
          text: data.error || "Something went wrong. Please try again.",
          confirmButtonColor: "#e91e63",
        });
      }
    } catch (err) {
      console.error(err);

      Swal.fire({
        icon: "error",
        title: "Connection Error",
        text: "Could not reach the server. Check that Django is running and try again.",
        confirmButtonColor: "#e91e63",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="application-page">
      <header className="application-header">
        <p>HERPATH OPPORTUNITIES</p>
        <h1>Apply for an Opportunity</h1>
        <p>
          Take the next step in your career journey.
          Complete the form below to submit your application.
        </p>
      </header>

      <form className="application-form" onSubmit={handleSubmit}>
        <h2>Application Details</h2>

        <label>
          Opportunity
          <input
            type="text"
            name="opportunity"
            value={opportunity}
            placeholder="Selected opportunity"
            readOnly
          />
        </label>

        <label>
          Why are you interested in this opportunity?
          <textarea
            name="reason"
            value={reason}
            onChange={(event) => setReason(event.target.value)}
            placeholder="Tell us why you would like to apply..."
            rows="5"
            required
          />
        </label>

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Submitting..." : "Submit Application"}
        </button>
      </form>
    </main>
  );
}

export default ApplicationForm;