export interface ContactUsPayload {
  name: string;
  phoneNumber: string;
  countryCode: string;
  email?: string;
  feedback: string;
  queryType: "feedback" | "enquiry" | "complaint";
}

export interface ContactUsResponse {
  statusCode: number;
  message: string;
  type: string;
}

export interface FAQ {
  _id: string;
  question: string;
  answer: string;
  faqType: string;
  faqLanguageType: string;
  type: string;
  faqSequence: number;
}

export interface FAQListResponse {
  statusCode: number;
  message: string;
  data: {
    list: FAQ[];
  };
}

export interface SupportDetails {
  contactNumber: string;
  email: string;
}

export interface SupportDetailsResponse {
  statusCode: number;
  message: string;
  data: SupportDetails;
}