function QuoteCard({ quote, author }) {
  return (
    <div className="bg-white shadow-lg rounded-xl p-6 text-center">
      <p className="text-xl font-medium text-gray-800">
        "{quote}"
      </p>

      <h3 className="mt-4 text-gray-600 font-semibold">
        - {author}
      </h3>
    </div>
  );
}

export default QuoteCard;