function SkeletonLoader({ count = 3 }) {
    return (
        <div className="skeleton-list">
            {Array.from({ length: count }).map((_, index) => (
                <div className="skeleton-card" key={index}>
                    <div className="skeleton skeleton-icon"></div>

                    <div className="skeleton-content">
                        <div className="skeleton skeleton-title"></div>
                        <div className="skeleton skeleton-text"></div>
                    </div>

                    <div className="skeleton skeleton-badge"></div>
                </div>
            ))}
        </div>
    );
}

export default SkeletonLoader;
