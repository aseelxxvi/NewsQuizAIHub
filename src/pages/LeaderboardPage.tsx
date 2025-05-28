import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Medal, Trophy, Award, ArrowLeft } from "lucide-react";

const leaderboardData = [
  { id: 1, name: "Alex Johnson", score: 9850, quizzes: 42, avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde", badge: "Quiz Champion" },
  { id: 2, name: "Jamie Smith", score: 8720, quizzes: 36, avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330", badge: "News Guru" },
  { id: 3, name: "Morgan Taylor", score: 8350, quizzes: 31, avatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12", badge: "Knowledge Seeker" },
  { id: 4, name: "Casey Brown", score: 7600, quizzes: 28, avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80" },
  { id: 5, name: "Jordan Wilson", score: 7200, quizzes: 25, avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e" },
  { id: 6, name: "Riley Davis", score: 6800, quizzes: 23, avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e" },
  { id: 7, name: "Quinn Miller", score: 6300, quizzes: 21, avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb" },
  { id: 8, name: "Taylor Moore", score: 5900, quizzes: 19, avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36" },
  { id: 9, name: "Sam Williams", score: 5400, quizzes: 18, avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d" },
  { id: 10, name: "Drew Clark", score: 5100, quizzes: 16, avatar: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79" },
];

const LeaderboardPage = () => {
  const navigate = useNavigate();

  const goBack = () => {
    navigate(-1);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8">
        <Button 
          variant="ghost" 
          size="sm" 
          className="mb-4 flex items-center"
          onClick={goBack}
        >
          <ArrowLeft size={16} className="mr-2" /> Back
        </Button>

        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-4">Leaderboard</h1>
          <p className="text-muted-foreground">
            Our top quiz masters who have demonstrated exceptional knowledge across various topics.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="order-1 md:order-0">
            <div className="bg-card border shadow-md rounded-lg p-6 text-center relative mt-6">
              <div className="absolute -top-10 left-1/2 transform -translate-x-1/2">
                <div className="bg-secondary text-secondary-foreground rounded-full w-20 h-20 flex items-center justify-center text-3xl">
                  <Medal size={40} />
                </div>
              </div>
              <div className="mt-8">
                <Avatar className="w-24 h-24 mx-auto border-4 border-secondary">
                  <AvatarImage src={leaderboardData[1].avatar} alt={leaderboardData[1].name} />
                  <AvatarFallback>{leaderboardData[1].name.slice(0, 2)}</AvatarFallback>
                </Avatar>
                <h3 className="text-xl font-bold mt-4">{leaderboardData[1].name}</h3>
                <p className="text-muted-foreground">Score: {leaderboardData[1].score}</p>
                <p className="text-sm text-muted-foreground">{leaderboardData[1].quizzes} quizzes completed</p>
                {leaderboardData[1].badge && (
                  <Badge variant="secondary" className="mt-2">{leaderboardData[1].badge}</Badge>
                )}
              </div>
            </div>
          </div>
          
          <div className="order-0 md:order-1">
            <div className="bg-card border shadow-md rounded-lg p-6 text-center relative mt-0">
              <div className="absolute -top-12 left-1/2 transform -translate-x-1/2">
                <div className="bg-primary text-primary-foreground rounded-full w-24 h-24 flex items-center justify-center text-3xl">
                  <Trophy size={48} />
                </div>
              </div>
              <div className="mt-10">
                <Avatar className="w-28 h-28 mx-auto border-4 border-primary">
                  <AvatarImage src={leaderboardData[0].avatar} alt={leaderboardData[0].name} />
                  <AvatarFallback>{leaderboardData[0].name.slice(0, 2)}</AvatarFallback>
                </Avatar>
                <h3 className="text-2xl font-bold mt-4">{leaderboardData[0].name}</h3>
                <p className="text-muted-foreground text-lg">Score: {leaderboardData[0].score}</p>
                <p className="text-sm text-muted-foreground">{leaderboardData[0].quizzes} quizzes completed</p>
                {leaderboardData[0].badge && (
                  <Badge variant="default" className="mt-2">{leaderboardData[0].badge}</Badge>
                )}
              </div>
            </div>
          </div>
          
          <div className="order-2">
            <div className="bg-card border shadow-md rounded-lg p-6 text-center relative mt-6">
              <div className="absolute -top-10 left-1/2 transform -translate-x-1/2">
                <div className="bg-muted text-muted-foreground rounded-full w-20 h-20 flex items-center justify-center text-3xl">
                  <Award size={40} />
                </div>
              </div>
              <div className="mt-8">
                <Avatar className="w-24 h-24 mx-auto border-4 border-muted">
                  <AvatarImage src={leaderboardData[2].avatar} alt={leaderboardData[2].name} />
                  <AvatarFallback>{leaderboardData[2].name.slice(0, 2)}</AvatarFallback>
                </Avatar>
                <h3 className="text-xl font-bold mt-4">{leaderboardData[2].name}</h3>
                <p className="text-muted-foreground">Score: {leaderboardData[2].score}</p>
                <p className="text-sm text-muted-foreground">{leaderboardData[2].quizzes} quizzes completed</p>
                {leaderboardData[2].badge && (
                  <Badge variant="outline" className="mt-2">{leaderboardData[2].badge}</Badge>
                )}
              </div>
            </div>
          </div>
        </div>
        
        <div className="bg-card border rounded-lg shadow overflow-hidden">
          <table className="min-w-full divide-y divide-border">
            <thead className="bg-muted/50">
              <tr>
                <th scope="col" className="px-6 py-4 text-left text-sm font-medium">Rank</th>
                <th scope="col" className="px-6 py-4 text-left text-sm font-medium">User</th>
                <th scope="col" className="px-6 py-4 text-right text-sm font-medium">Quizzes</th>
                <th scope="col" className="px-6 py-4 text-right text-sm font-medium">Score</th>
              </tr>
            </thead>
            <tbody className="bg-card divide-y divide-border">
              {leaderboardData.map((user, index) => (
                <tr key={user.id} className={index < 3 ? "bg-muted/20" : ""}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    {index + 1}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <Avatar>
                          <AvatarImage src={user.avatar} alt={user.name} />
                          <AvatarFallback>{user.name.slice(0, 2)}</AvatarFallback>
                        </Avatar>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium">{user.name}</div>
                        {user.badge && <Badge variant="outline" className="mt-1 text-xs">{user.badge}</Badge>}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-right">{user.quizzes}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-right">{user.score}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default LeaderboardPage;
