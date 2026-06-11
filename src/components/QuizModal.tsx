import type { QuizQuestion } from "../types";

interface QuizModalProps {
  open: boolean;
  question: QuizQuestion | null;
  onAnswer: (answer: string) => void;
  onClose: () => void;
}

export default function QuizModal({
  open,
  question,
  onAnswer,
  onClose,
}: QuizModalProps) {
  if (!open || !question) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <div className="modal-content">
          <div className="modal-emoji">🧠</div>
          <p className="modal-kicker">Bonus quiz</p>
          <h2 className="modal-title">{question.question}</h2>
          <p className="modal-text">
            Answer correctly for <strong>1 more chance</strong>. If not, you
            still get
            <strong> Stickers</strong>.
          </p>

          <div className="quiz-options">
            {question.options.map((option) => (
              <button
                key={option}
                type="button"
                className="quiz-option"
                onClick={() => onAnswer(option)}
              >
                {option}
              </button>
            ))}
          </div>

          <div className="modal-actions">
            <button
              type="button"
              className="button button--ghost"
              onClick={onClose}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
