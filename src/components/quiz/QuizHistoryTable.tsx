
import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatDistanceToNow } from "date-fns";

interface QuizHistoryEntry {
  quizId: string;
  date: string;
  score: number;
  totalQuestions: number;
}

const QuizHistoryTable = () => {
  const [history, setHistory] = React.useState<QuizHistoryEntry[]>([]);

  React.useEffect(() => {
    const savedHistory = localStorage.getItem('quizHistory');
    if (savedHistory) {
      const parsedHistory = JSON.parse(savedHistory);
      setHistory(parsedHistory);
    }
  }, []);

  if (history.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">No quiz history yet. Take some quizzes to see your results here!</p>
      </div>
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Date</TableHead>
          <TableHead>Score</TableHead>
          <TableHead className="text-right">Percentage</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {history.map((entry, index) => (
          <TableRow key={index}>
            <TableCell>
              {formatDistanceToNow(new Date(entry.date), { addSuffix: true })}
            </TableCell>
            <TableCell>
              {entry.score} / {entry.totalQuestions}
            </TableCell>
            <TableCell className="text-right">
              {Math.round((entry.score / entry.totalQuestions) * 100)}%
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default QuizHistoryTable;
