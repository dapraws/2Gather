import type { ClaimFormData } from "../types";

type ModalStep = "celebrate" | "form" | "success" | "retry";

interface PrizeModalProps {
  open: boolean;
  step: ModalStep;
  prizeLabel: string;
  form: ClaimFormData;
  error: string;
  syncWarning: string;
  submitting: boolean;
  retryTitle?: string;
  retryDescription?: string;
  onChange: (field: keyof ClaimFormData, value: string) => void;
  onPrimary: () => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  onClose: () => void;
}

export default function PrizeModal({
  open,
  step,
  prizeLabel,
  form,
  error,
  syncWarning,
  submitting,
  retryTitle,
  retryDescription,
  onChange,
  onPrimary,
  onSubmit,
  onClose,
}: PrizeModalProps) {
  if (!open) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-card">
        {step === "celebrate" && (
          <div className="modal-content">
            <div className="modal-emoji">🎉</div>
            <p className="modal-kicker">Prize unlocked</p>
            <h2 className="modal-title">You won: {prizeLabel}!</h2>
            <p className="modal-text">
              Claim your prize and join the 2Gather waitlist!
            </p>

            <div className="modal-actions">
              <button
                type="button"
                className="button button--primary"
                onClick={onPrimary}
              >
                Claim &amp; Join Waitlist →
              </button>
            </div>
          </div>
        )}

        {step === "retry" && (
          <div className="modal-content">
            <div className="modal-emoji">✨</div>
            <p className="modal-kicker">Bonus round</p>
            <h2 className="modal-title">
              {retryTitle || "Lucky you! 1 More Chance!"}
            </h2>
            <p className="modal-text">
              {retryDescription || "Tap below to spin again and win a prize."}
            </p>

            <div className="modal-actions">
              <button
                type="button"
                className="button button--primary"
                onClick={onPrimary}
              >
                Spin Again →
              </button>
            </div>
          </div>
        )}

        {step === "form" && (
          <form className="modal-content" onSubmit={onSubmit}>
            <div className="modal-emoji">🏆</div>
            <p className="modal-kicker">Reserve your prize</p>
            <h2 className="modal-title">You won: {prizeLabel}!</h2>
            <p className="modal-text">
              Add your details so we can reserve it for you and send your
              early-access invite.
            </p>

            <div className="form-group">
              <label htmlFor="fullName">Full Name</label>
              <input
                id="fullName"
                type="text"
                value={form.fullName}
                onChange={(e) => onChange("fullName", e.target.value)}
                placeholder="Your full name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="appleId">Apple Account / Apple ID Email</label>
              <input
                id="appleId"
                type="email"
                value={form.appleId}
                onChange={(e) => onChange("appleId", e.target.value)}
                placeholder="name@icloud.com"
              />
            </div>

            {error ? <div className="form-error">{error}</div> : null}

            <div className="modal-actions modal-actions--row">
              <button
                type="button"
                className="button button--ghost"
                onClick={onClose}
              >
                Close
              </button>

              <button
                type="submit"
                className="button button--primary"
                disabled={submitting}
              >
                {submitting ? (
                  <span className="button-inline">
                    <span className="spinner" />
                    Submitting...
                  </span>
                ) : (
                  "Submit & Claim 🎁"
                )}
              </button>
            </div>
          </form>
        )}

        {step === "success" && (
          <div className="modal-content">
            <div className="modal-emoji">🎉</div>
            <h2 className="modal-title">🎉 You're on the list!</h2>

            <p className="modal-text modal-text--left">
              Hey {form.fullName}! Your prize is officially reserved.
              <br />
              2Gather is coming soon to the App Store — and you'll be one of the
              first to know. Once we launch, we'll personally invite your Apple
              ID to experience 2Gather before anyone else.
              <br />
              Until then, keep an eye on your inbox. Something good is coming.
              👀
            </p>

            <p className="modal-subtext">
              We'll send a TestFlight or App Store invite to {form.appleId} as
              soon as 2Gather goes live.
            </p>

            {syncWarning ? (
              <div className="form-warning">{syncWarning}</div>
            ) : null}

            <div className="modal-actions">
              <button
                type="button"
                className="button button--primary"
                onClick={onClose}
              >
                Can't wait! 🚀
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
