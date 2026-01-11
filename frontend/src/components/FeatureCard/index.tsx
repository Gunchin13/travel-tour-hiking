import type { featureCard } from "../../types/featureCard";

const FeatureCard: React.FC<featureCard> = ({ icon, title, description }) => {
  return (
    <div className="flex flex-col items-center justify-center gap-6">
      <span className="text-6xl text-[#FFA019]">{icon}</span>
      <span className="feature-title text-center text-[#193555] font-bold text-xl">
        {title}
      </span>
      <p className="text-center text-[#687D8E]">{description}</p>
    </div>
  );
};

export default FeatureCard;
