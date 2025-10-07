import "./FAQs.css";

import { Button } from "../../atoms";
import { FaqItem } from "../../molecules";

import arrowIcon from "../../../assets/icon-arrow.svg";
import arrowIconRed from "../../../assets/icon-red-arrow.svg";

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
                        <FaqItem
                            key={id}
                            question={question}
                            answer={answer}
                            defaultArrow={arrowIcon}
                            activeArrow={arrowIconRed}
                        />
                    ))}
                </div>

                <div className="faqs-cta">
                    <Button>More info</Button>
                </div>
            </div>
        </section>
    );
};

export default FAQs;