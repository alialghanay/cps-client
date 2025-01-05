import PropTypes from "prop-types";
import { FaSpinner } from "react-icons/fa";

const Spinner = ({ size = "md" }: { size?: "sm" | "md" | "lg" | "xl" }) => {
  // Define size classes
  const sizeClasses = {
    sm: "text-lg",
    md: "text-2xl", // default size
    lg: "text-4xl",
    xl: "text-8xl",
  };

  return (
    <div className="spinner">
      <FaSpinner
        className={`animate-spin ${sizeClasses[size]} text-primary`}
        role="status"
      />
    </div>
  );
};

Spinner.propTypes = {
  size: PropTypes.oneOf(["sm", "md", "lg", "xl"]),
};

export default Spinner;
