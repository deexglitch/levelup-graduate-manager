/** First name in bold, last name in regular weight, as in the designs. */
function FullName({ graduate, className = "" }) {
  return (
    <span className={className}>
      <strong className="font-extrabold">{graduate.firstName}</strong> {graduate.lastName}
    </span>
  );
}

export default FullName;
