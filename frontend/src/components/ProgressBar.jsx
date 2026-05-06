function ProgressBar({ progress }) {
  return (
    <div className="mb-6">
      <div className="w-full bg-gray-200 h-4 rounded-full overflow-hidden">
        <div
          className="bg-green-500 h-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      <p className="mt-2 text-sm text-gray-600">
        {Math.round(progress)}% Completed
      </p>
    </div>
  );
}

export default ProgressBar;