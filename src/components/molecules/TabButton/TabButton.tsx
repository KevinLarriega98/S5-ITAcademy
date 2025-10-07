type TabButtonProps = {
    label: string;
    isActive: boolean;
    onClick: () => void;
};

const TabButton = ({ label, isActive, onClick }: TabButtonProps) => (
    <div className="tab-div">
        <button className={`tab-btn ${isActive ? "active" : ""}`.trim()} onClick={onClick} type="button">
            {label}
        </button>
    </div>
);

export default TabButton;