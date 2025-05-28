
export const getDifficultyColor = (difficulty: string) => {
  switch (difficulty) {
    case "Easy":
      return "bg-green-500 hover:bg-green-600";
    case "Medium":
      return "bg-yellow-500 hover:bg-yellow-600";
    case "Hard":
      return "bg-red-500 hover:bg-red-600";
    default:
      return "bg-blue-500 hover:bg-blue-600";
  }
};
