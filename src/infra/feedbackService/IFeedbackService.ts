export type FeedBackType = "success" | "error"

type Feedback = {
  type: FeedBackType;
  message: string;
  description?: string;
}

export interface IFeedbackService {
  send: (feedback: Feedback) => void;
}