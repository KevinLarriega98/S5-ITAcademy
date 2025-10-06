import "./FAQs.css";

import arrowIcon from "../../assets/icon-arrow.svg";
import arrowIconRed from "../../assets/icon-red-arrow.svg";

type FAQItem = {
    id: string;
    question: string;
    answer: string;
};

const faqItems: FAQItem[] = [
    {
        id: "bookmark",
        question: "What is Bookmark?",
        answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    },
    {
        id: "request",
        question: "How can I request a new browser?",
        answer: "Vivamus luctus urna sed urna ultricies ac tempor dui sagittis.",
    },
    {
        id: "mobile",
        question: "Is there a mobile app?",
        answer: "Aliquam erat volutpat. Nam dui mi, tincidunt quis.",
    },
    {
        id: "chromium",
        question: "What about other Chromium browsers?",
        answer: "Aliquam erat volutpat. Nam dui mi, tincidunt quis.",
    },
];

const FAQs = () => {
    return (
        <section className="section">
            <div className="container-max section-container">
                <div className="section-intro text-column">
                    <h1 className="heading-primary">Frequently Asked Questions</h1>
                    <p className="text-secondary">
                        Here are some of our FAQs. If you have any other questions you'd like answered please feel free
                        to email us.
                    </p>
                </div>

                <div className="faqs-accordion">
                    {faqItems.map(({ id, question, answer }) => (
                        <details key={id} className="faqs-item">
                            <summary className="faqs-question">
                                <span>{question}</span>
                                <span className="faqs-arrow-wrapper">
                                    <img
                                        src={arrowIcon}
                                        alt=""
                                        aria-hidden="true"
                                        className="faqs-arrow"
                                        data-arrow="default"
                                    />
                                    <img
                                        src={arrowIconRed}
                                        alt=""
                                        aria-hidden="true"
                                        className="faqs-arrow"
                                        data-arrow="open"
                                    />
                                </span>
                            </summary>
                            <p className="faqs-answer text-secondary">{answer}</p>
                        </details>
                    ))}
                </div>

                <div className="faqs-cta">
                    <button type="button" className="btn btn-primary">
                        More info
                    </button>
                </div>
            </div>
        </section>
    );
};

export default FAQs;
