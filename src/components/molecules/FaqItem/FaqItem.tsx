type FaqItemProps = {
    question: string;
    answer: string;
    defaultArrow: string;
    activeArrow: string;
};

const FaqItem = ({ question, answer, defaultArrow, activeArrow }: FaqItemProps) => (
    <details className="faqs-item">
        <summary className="faqs-question">
            <span>{question}</span>
            <span className="faqs-arrow-wrapper">
                <img src={defaultArrow} alt="" aria-hidden="true" className="faqs-arrow" data-arrow="default" />
                <img src={activeArrow} alt="" aria-hidden="true" className="faqs-arrow" data-arrow="open" />
            </span>
        </summary>
        <p className="faqs-answer text-secondary">{answer}</p>
    </details>
);

export default FaqItem;