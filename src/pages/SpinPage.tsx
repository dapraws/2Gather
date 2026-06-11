import { useState } from "react";
import SpinWheel from "../components/SpinWheel";
import PrizeModal from "../components/PrizeModal";
import QuizModal from "../components/QuizModal";
import { PRIZES, FALLBACK_PRIZE } from "../data/prizes";
import { fireCelebration } from "../utils/confetti";
import { getRandomQuizQuestion } from "../utils/quiz";
import { submitToGoogleSheets } from "../utils/submitToSheets";
import type {
  ClaimFormData,
  PrizeSegment,
  QuizQuestion,
  SoundControls,
} from "../types";

type ModalStep = "celebrate" | "form" | "success" | "retry";

interface SpinPageProps {
  sounds: SoundControls;
}

const BONUS_RETRY_PRIZE: PrizeSegment = {
  id: "bonus-retry",
  label: "1 More Chance",
  type: "retry",
};

export default function SpinPage({ sounds }: SpinPageProps) {
  const [selectedPrize, setSelectedPrize] = useState<PrizeSegment | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalStep, setModalStep] = useState<ModalStep>("celebrate");
  const [retryTitle, setRetryTitle] = useState("");
  const [retryDescription, setRetryDescription] = useState("");

  const [quizOpen, setQuizOpen] = useState(false);
  const [quizQuestion, setQuizQuestion] = useState<QuizQuestion | null>(null);

  const [form, setForm] = useState<ClaimFormData>({
    fullName: "",
    appleId: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [syncWarning, setSyncWarning] = useState("");
  const [quizResult, setQuizResult] = useState<
    "correct" | "wrong" | "not_used"
  >("not_used");

  const [extraChanceUsed, setExtraChanceUsed] = useState(false);
  const [quizUsed, setQuizUsed] = useState(false);

  // ─── helpers ────────────────────────────────────────────────────────────────

  const openPrizeFlow = (prize: PrizeSegment) => {
    setSelectedPrize(prize);
    setModalStep("celebrate");
    setModalOpen(true);
    fireCelebration();
  };

  const closeAll = () => {
    setModalOpen(false);
    setSelectedPrize(null);
    setModalStep("celebrate");
    setRetryTitle("");
    setRetryDescription("");
    setQuizOpen(false);
    setQuizQuestion(null);
    setForm({ fullName: "", appleId: "" });
    setError("");
    setSyncWarning("");
    setSubmitting(false);
    setQuizResult("not_used");
  };

  // ─── wheel result handler ────────────────────────────────────────────────────

  const handleResult = (prize: PrizeSegment) => {
    // "retry" segment
    if (prize.type === "retry") {
      if (extraChanceUsed) {
        openPrizeFlow(FALLBACK_PRIZE);
        return;
      }
      setExtraChanceUsed(true);
      setSelectedPrize(BONUS_RETRY_PRIZE);
      setRetryTitle("Lucky you! 1 More Chance!");
      setRetryDescription("Tap below to spin again for another prize.");
      setModalStep("retry");
      setModalOpen(true);
      return;
    }

    // "quiz" segment
    if (prize.type === "quiz") {
      if (quizUsed) {
        openPrizeFlow(FALLBACK_PRIZE);
        return;
      }
      setQuizUsed(true);
      setQuizQuestion(getRandomQuizQuestion());
      setQuizOpen(true);
      return;
    }

    // normal prize
    openPrizeFlow(prize);
  };

  // ─── quiz answer ─────────────────────────────────────────────────────────────

  const handleQuizAnswer = (answer: string) => {
    if (!quizQuestion) return;

    setQuizOpen(false);

    if (answer === quizQuestion.answer) {
      // Correct → bonus retry
      setQuizResult("correct");
      setSelectedPrize(BONUS_RETRY_PRIZE);
      setRetryTitle("Correct! 🎉 1 More Spin!");
      setRetryDescription("You answered correctly! Spin again to win a prize.");
      setModalStep("retry");
      setModalOpen(true);
    } else {
      // Wrong → fallback stickers
      setQuizResult("wrong");
      openPrizeFlow(FALLBACK_PRIZE);
    }
  };

  // ─── modal primary button ────────────────────────────────────────────────────

  const handleModalPrimary = () => {
    if (modalStep === "celebrate") {
      setModalStep("form");
    } else if (modalStep === "retry") {
      // Close modal so the wheel is visible again for another spin
      setModalOpen(false);
    }
  };

  // ─── form field change ───────────────────────────────────────────────────────

  const handleFormChange = (field: keyof ClaimFormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setError("");
  };

  // ─── form submit ─────────────────────────────────────────────────────────────

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const { fullName, appleId } = form;

    if (!fullName.trim()) {
      setError("Please enter your full name.");
      return;
    }
    if (!appleId.trim() || !appleId.includes("@")) {
      setError("Please enter a valid Apple ID email.");
      return;
    }

    setSubmitting(true);
    setError("");

    const payload = {
      name: fullName.trim(),
      apple_id: appleId.trim(),
      prize_won: selectedPrize?.label ?? "Unknown",
      timestamp: new Date().toISOString(),
      source: "2Gather Exhibition Spin Wheel",
      quiz_result: quizResult,
    };

    try {
      const result = await submitToGoogleSheets(payload);

      if (result?.skipped) {
        setSyncWarning(
          "Note: prize list sync is offline — your details are saved locally for now.",
        );
      }

      setModalStep("success");
      fireCelebration(80);
    } catch {
      setError(
        "Couldn't reach our server right now, but your prize is still reserved! Please show this screen to the booth crew.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  // ─── render ──────────────────────────────────────────────────────────────────

  return (
    <main className="spin-page">
      <div className="spin-page__header">
        <p className="spin-page__eyebrow">Apple Developer Academy Exhibition</p>
        <h1 className="spin-page__title">Spin to win</h1>
        {/* <p className="spin-page__subtitle">
          One spin per visitor. Good luck! 🍀
        </p> */}
      </div>

      <SpinWheel prizes={PRIZES} sounds={sounds} onResult={handleResult} />

      <PrizeModal
        open={modalOpen}
        step={modalStep}
        prizeLabel={selectedPrize?.label ?? ""}
        form={form}
        error={error}
        syncWarning={syncWarning}
        submitting={submitting}
        retryTitle={retryTitle}
        retryDescription={retryDescription}
        onChange={handleFormChange}
        onPrimary={handleModalPrimary}
        onSubmit={handleSubmit}
        onClose={closeAll}
      />

      <QuizModal
        open={quizOpen}
        question={quizQuestion}
        onAnswer={handleQuizAnswer}
        onClose={() => {
          setQuizOpen(false);
          openPrizeFlow(FALLBACK_PRIZE);
        }}
      />
    </main>
  );
}
