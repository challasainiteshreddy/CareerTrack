import { useNavigate } from "react-router-dom";

function EmptyState({
    icon = "📭",
    title = "Nothing here yet",
    description = "There is no data to display right now.",
    buttonText,
    buttonLink
}) {
    const navigate = useNavigate();

    return (
        <div className="empty-state">
            <div className="empty-state-icon">
                {icon}
            </div>

            <h2>{title}</h2>

            <p>{description}</p>

            {buttonText && buttonLink && (
                <button
                    className="empty-state-button"
                    onClick={() => navigate(buttonLink)}
                >
                    {buttonText}
                </button>
            )}
        </div>
    );
}

export default EmptyState;
