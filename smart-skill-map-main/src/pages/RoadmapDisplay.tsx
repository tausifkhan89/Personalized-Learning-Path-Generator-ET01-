import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Brain, 
  Download, 
  Clock, 
  CheckCircle, 
  ExternalLink, 
  Play,
  BookOpen,
  Code,
  Video,
  FileText,
  Star
} from "lucide-react";

const RoadmapDisplay = () => {
  // Mock data for demonstration
  const roadmapData = {
    skill: "Python",
    totalWeeks: 8,
    currentWeek: 1,
    progress: 12,
    weeks: [
      {
        week: 1,
        title: "Python Fundamentals",
        description: "Master the basics of Python syntax, variables, and data types",
        status: "current",
        estimated: "8-10 hours",
        topics: ["Variables & Data Types", "Control Structures", "Functions", "Basic I/O"],
        resources: [
          { type: "video", title: "Python Crash Course", platform: "YouTube", duration: "2h 30m", rating: 4.8 },
          { type: "article", title: "Python Official Tutorial", platform: "Python.org", duration: "30m read" },
          { type: "practice", title: "Python Basics Exercises", platform: "HackerRank", duration: "2h practice" },
          { type: "documentation", title: "Python Documentation", platform: "Python.org", duration: "Reference" }
        ]
      },
      {
        week: 2,
        title: "Data Structures & Algorithms",
        description: "Learn Python's built-in data structures and basic algorithms",
        status: "upcoming",
        estimated: "10-12 hours",
        topics: ["Lists & Tuples", "Dictionaries & Sets", "List Comprehensions", "Basic Algorithms"],
        resources: [
          { type: "video", title: "Data Structures in Python", platform: "Coursera", duration: "3h", rating: 4.7 },
          { type: "article", title: "Python Data Structures Guide", platform: "Real Python", duration: "45m read" },
          { type: "practice", title: "Algorithm Challenges", platform: "LeetCode", duration: "3h practice" }
        ]
      },
      {
        week: 3,
        title: "Object-Oriented Programming",
        description: "Understand classes, objects, inheritance, and OOP principles",
        status: "upcoming",
        estimated: "12-15 hours",
        topics: ["Classes & Objects", "Inheritance", "Polymorphism", "Encapsulation"],
        resources: [
          { type: "video", title: "OOP in Python", platform: "Udemy", duration: "4h", rating: 4.9 },
          { type: "article", title: "Python OOP Tutorial", platform: "GeeksforGeeks", duration: "1h read" },
          { type: "practice", title: "OOP Projects", platform: "GitHub", duration: "4h coding" }
        ]
      },
      {
        week: 4,
        title: "File Handling & Error Management",
        description: "Learn to work with files and handle exceptions gracefully",
        status: "upcoming",
        estimated: "8-10 hours",
        topics: ["File I/O Operations", "Exception Handling", "Context Managers", "Logging"],
        resources: [
          { type: "video", title: "Python File Handling", platform: "YouTube", duration: "1h 45m", rating: 4.6 },
          { type: "article", title: "Error Handling Best Practices", platform: "Real Python", duration: "30m read" },
          { type: "practice", title: "File Processing Exercises", platform: "Codewars", duration: "3h practice" }
        ]
      }
    ]
  };

  const getResourceIcon = (type: string) => {
    switch (type) {
      case 'video': return Video;
      case 'article': return FileText;
      case 'practice': return Code;
      case 'documentation': return BookOpen;
      default: return ExternalLink;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-success';
      case 'current': return 'bg-gradient-primary';
      case 'upcoming': return 'bg-muted';
      default: return 'bg-muted';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 backdrop-blur-sm bg-background/80">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
              <Brain className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              SkillPath
            </span>
          </div>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Download PDF
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-6 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-12">
            <div className="space-y-4">
              <Badge className="px-4 py-2 bg-gradient-primary text-primary-foreground">
                {roadmapData.skill} Learning Path
              </Badge>
              <h1 className="text-4xl font-bold">
                Your Personalized <span className="bg-gradient-primary bg-clip-text text-transparent">
                  {roadmapData.skill}
                </span> Roadmap
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                A comprehensive {roadmapData.totalWeeks}-week journey to master {roadmapData.skill} 
                with curated resources and hands-on practice.
              </p>
            </div>

            {/* Progress Overview */}
            <Card className="p-6 mt-8 bg-gradient-card border-border/50">
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">{roadmapData.progress}%</div>
                  <div className="text-sm text-muted-foreground">Overall Progress</div>
                  <Progress value={roadmapData.progress} className="mt-2" />
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-secondary mb-2">
                    {roadmapData.currentWeek}/{roadmapData.totalWeeks}
                  </div>
                  <div className="text-sm text-muted-foreground">Current Week</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-success mb-2">
                    {roadmapData.totalWeeks * 10}+
                  </div>
                  <div className="text-sm text-muted-foreground">Hours of Content</div>
                </div>
              </div>
            </Card>
          </div>

          {/* Weekly Roadmap */}
          <div className="space-y-8">
            {roadmapData.weeks.map((week) => (
              <Card 
                key={week.week} 
                className={`p-8 bg-gradient-card border-border/50 transition-all duration-300 ${
                  week.status === 'current' ? 'shadow-elegant border-primary/50' : ''
                }`}
              >
                <div className="space-y-6">
                  {/* Week Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${getStatusColor(week.status)}`}>
                        {week.status === 'completed' ? (
                          <CheckCircle className="w-6 h-6 text-white" />
                        ) : week.status === 'current' ? (
                          <Play className="w-6 h-6 text-white" />
                        ) : (
                          <span className="text-lg font-bold text-muted-foreground">{week.week}</span>
                        )}
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold mb-2">
                          Week {week.week}: {week.title}
                        </h3>
                        <p className="text-muted-foreground mb-4">{week.description}</p>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <div className="flex items-center space-x-2">
                            <Clock className="w-4 h-4" />
                            <span>{week.estimated}</span>
                          </div>
                          <Badge variant="outline">{week.status}</Badge>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Topics */}
                  <div>
                    <h4 className="font-semibold mb-3">Key Topics</h4>
                    <div className="flex flex-wrap gap-2">
                      {week.topics.map((topic, index) => (
                        <Badge key={index} variant="secondary" className="px-3 py-1">
                          {topic}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Resources */}
                  <div>
                    <h4 className="font-semibold mb-4">Learning Resources</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      {week.resources.map((resource, index) => {
                        const IconComponent = getResourceIcon(resource.type);
                        return (
                          <Card key={index} className="p-4 bg-background/50 border-border/30 hover:shadow-card transition-all duration-200 group cursor-pointer">
                            <div className="flex items-start space-x-3">
                              <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                                <IconComponent className="w-5 h-5 text-primary-foreground" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center space-x-2 mb-1">
                                  <h5 className="font-medium text-sm group-hover:text-primary transition-colors">
                                    {resource.title}
                                  </h5>
                                  <ExternalLink className="w-3 h-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                                </div>
                                <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                                  <span>{resource.platform}</span>
                                  <span>•</span>
                                  <span>{resource.duration}</span>
                                  {resource.rating && (
                                    <>
                                      <span>•</span>
                                      <div className="flex items-center space-x-1">
                                        <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                                        <span>{resource.rating}</span>
                                      </div>
                                    </>
                                  )}
                                </div>
                              </div>
                            </div>
                          </Card>
                        );
                      })}
                    </div>
                  </div>

                  {/* Action Button */}
                  {week.status === 'current' && (
                    <div className="pt-4">
                      <Button className="shadow-glow">
                        Start Week {week.week}
                        <Play className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>

          {/* Next Steps */}
          <Card className="p-8 mt-12 bg-gradient-card border-border/50 text-center">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold">Ready to Continue Your Journey?</h3>
              <p className="text-muted-foreground">
                Complete your current week and unlock the next phase of your learning path.
              </p>
              <div className="flex justify-center space-x-4">
                <Button variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  Save Roadmap
                </Button>
                <Button>
                  Continue Learning
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default RoadmapDisplay;